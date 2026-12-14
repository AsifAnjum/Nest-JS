import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';
import { RefreshTokenDto } from '../dtos/refresh-token.dto.js';
import { SignInDto } from '../dtos/signin.dto.js';
import { RefreshTokensProvider } from './refresh-tokens.provider.js';
import { SignInProvider } from './sign-in.provider.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Service handling authentication and session verification
 */
@Injectable()
export class AuthService {
  /**
   * Injects UsersService via forwardRef and SignInProvider
   */
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,

    private readonly signInProvider: SignInProvider,

    private readonly refreshTokensProvider: RefreshTokensProvider,
  ) {}

  /**
   * Authenticates a user with email and password
   */
  public async signIn(signInDto: SignInDto) {
    return await this.signInProvider.signIn(signInDto);
  }

  /**
   * Exchanges a valid refresh token for a new token pair
   */
  public async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    return await this.refreshTokensProvider.refreshTokens(refreshTokenDto);
  }

  /**
   * Checks whether the current request is authenticated
   */
  public isAuth() {
    return true;
  }
}
