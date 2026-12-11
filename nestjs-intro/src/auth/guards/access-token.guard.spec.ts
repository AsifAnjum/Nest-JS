import type { ExecutionContext } from '@nestjs/common';
import { UnauthorizedException } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import jwtConfig from '../config/jwt.config.js';
import { AccessTokenGuard } from './access-token.guard.js';

describe('AccessTokenGuard', () => {
  const verifyAsync = vi.fn();
  const jwtConfiguration = {
    secret: 'test-secret',
    audience: 'test-audience',
    issuer: 'test-issuer',
    accessTokenTtl: 3600,
  } satisfies ConfigType<typeof jwtConfig>;

  let guard: AccessTokenGuard;

  const createContext = (authorization?: string) => {
    const request = { headers: { authorization } };
    const context = {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as unknown as ExecutionContext;

    return { context, request };
  };

  beforeEach(async () => {
    verifyAsync.mockReset();

    const module = await Test.createTestingModule({
      providers: [
        AccessTokenGuard,
        { provide: JwtService, useValue: { verifyAsync } },
        { provide: jwtConfig.KEY, useValue: jwtConfiguration },
      ],
    }).compile();

    guard = module.get(AccessTokenGuard);
  });

  it('attaches the payload for a valid bearer token', async () => {
    const payload = { sub: 1, email: 'user@example.com' };
    verifyAsync.mockResolvedValue(payload);
    const { context, request } = createContext('Bearer valid-token');

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(verifyAsync).toHaveBeenCalledWith('valid-token', {
      audience: jwtConfiguration.audience,
      issuer: jwtConfiguration.issuer,
      secret: jwtConfiguration.secret,
    });
    expect(request).toHaveProperty('user', payload);
  });

  it('rejects a missing bearer token', async () => {
    const { context } = createContext();

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(verifyAsync).not.toHaveBeenCalled();
  });

  it('rejects a non-bearer authorization header', async () => {
    const { context } = createContext('Basic abc');

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(verifyAsync).not.toHaveBeenCalled();
  });

  it('rejects when token verification fails', async () => {
    verifyAsync.mockRejectedValue(new Error('invalid token'));
    const { context } = createContext('Bearer bad-token');

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
