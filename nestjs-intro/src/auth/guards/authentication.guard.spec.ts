import type { ExecutionContext } from '@nestjs/common';
import { UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { AUTH_TYPE_KEY } from '../constants/auth.constants.js';
import { AuthType } from '../enums/auth-type.enum.js';
import { AccessTokenGuard } from './access-token.guard.js';
import { AuthenticationGuard } from './authentication.guard.js';

describe('AuthenticationGuard', () => {
  const accessTokenGuard = { canActivate: vi.fn() };
  const reflector = { getAllAndOverride: vi.fn() };

  const handler = () => undefined;
  class TestController {}
  const context = {
    getHandler: () => handler,
    getClass: () => TestController,
  } as unknown as ExecutionContext;

  let guard: AuthenticationGuard;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module = await Test.createTestingModule({
      providers: [
        AuthenticationGuard,
        { provide: Reflector, useValue: reflector },
        { provide: AccessTokenGuard, useValue: accessTokenGuard },
      ],
    }).compile();

    guard = module.get(AuthenticationGuard);
  });

  it('defaults to bearer auth when no metadata is present', async () => {
    reflector.getAllAndOverride.mockReturnValue(undefined);
    accessTokenGuard.canActivate.mockResolvedValue(true);

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(reflector.getAllAndOverride).toHaveBeenCalledWith(AUTH_TYPE_KEY, [
      handler,
      TestController,
    ]);
    expect(accessTokenGuard.canActivate).toHaveBeenCalledWith(context);
  });

  it('skips access token validation for None routes', async () => {
    reflector.getAllAndOverride.mockReturnValue([AuthType.None]);

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(accessTokenGuard.canActivate).not.toHaveBeenCalled();
  });

  it('rethrows the failure from the bearer guard', async () => {
    const error = new UnauthorizedException();
    reflector.getAllAndOverride.mockReturnValue([AuthType.Bearer]);
    accessTokenGuard.canActivate.mockRejectedValue(error);

    await expect(guard.canActivate(context)).rejects.toBe(error);
  });
});
