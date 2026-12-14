import { randomUUID } from 'node:crypto';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { User } from '../../users/user.entity.js';
import { UsersService } from '../../users/providers/users.service.js';
import jwtConfig from '../config/jwt.config.js';
import type { ActiveUserData } from '../interfaces/active-user-data.interface.js';
import { HashingProvider } from './hashing.provider.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Provider responsible for signing access and refresh tokens and persisting
 * the hashed refresh token on the user
 */
@Injectable()
export class GenerateTokensProvider {
  /**
   * Injects JwtService, jwt configuration, HashingProvider, and UsersService
   */
  constructor(
    private readonly jwtService: JwtService,

    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,

    private readonly hashingProvider: HashingProvider,

    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,
  ) {}

  /**
   * Signs a JWT for the given user and expiry
   */
  public async signToken<T extends object>(
    userId: number,
    expiresIn: number,
    payload?: T,
  ) {
    return await this.jwtService.signAsync(
      {
        sub: userId,
        ...payload,
      },
      {
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
        secret: this.jwtConfiguration.secret,
        expiresIn,
      },
    );
  }

  /**
   * Generates an access token and a refresh token, storing the refresh token hash
   */
  public async generateTokens(user: User) {
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<ActiveUserData>>(
        user.id,
        this.jwtConfiguration.accessTokenTtl,
        { email: user.email },
      ),
      this.signToken(user.id, this.jwtConfiguration.refreshTokenTtl, {
        jti: randomUUID(),
      }),
    ]);

    const hashedRefreshToken =
      await this.hashingProvider.hashPassword(refreshToken);

    await this.usersService.updateHashedRefreshToken(user.id, hashedRefreshToken);

    return { accessToken, refreshToken };
  }
}
