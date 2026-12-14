import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { User } from '../../users/user.entity.js';
import { UsersService } from '../../users/providers/users.service.js';
import jwtConfig from '../config/jwt.config.js';
import type { RefreshTokenDto } from '../dtos/refresh-token.dto.js';
import type { ActiveUserData } from '../interfaces/active-user-data.interface.js';
import { GenerateTokensProvider } from './generate-tokens.provider.js';
import { HashingProvider } from './hashing.provider.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Provider responsible for exchanging a valid refresh token for a new pair of
 * tokens, rotating the stored refresh token hash
 */
@Injectable()
export class RefreshTokensProvider {
  /**
   * Injects JwtService, jwt configuration, HashingProvider, UsersService, and
   * GenerateTokensProvider
   */
  constructor(
    private readonly jwtService: JwtService,

    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,

    private readonly hashingProvider: HashingProvider,

    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,

    private readonly generateTokensProvider: GenerateTokensProvider,
  ) {}

  /**
   * Verifies the refresh token, checks it against the stored hash, and issues
   * new tokens
   */
  public async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    const payload = await this.jwtService
      .verifyAsync<Pick<ActiveUserData, 'sub'>>(refreshTokenDto.refreshToken, {
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
        secret: this.jwtConfiguration.secret,
      })
      .catch(() => {
        throw new UnauthorizedException('Invalid refresh token');
      });

    const user: User = await this.usersService
      .findOneById(payload.sub)
      .catch(() => {
        throw new UnauthorizedException('Invalid refresh token');
      });

    if (!user.hashedRefreshToken) {
      throw new UnauthorizedException('Refresh token has been revoked');
    }

    const isValidRefreshToken = await this.hashingProvider
      .comparePassword(refreshTokenDto.refreshToken, user.hashedRefreshToken)
      .catch(() => {
        throw new UnauthorizedException('Invalid refresh token');
      });

    if (!isValidRefreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return await this.generateTokensProvider.generateTokens(user);
  }
}
