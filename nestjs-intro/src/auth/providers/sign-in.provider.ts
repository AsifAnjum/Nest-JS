import {
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';
import { SignInDto } from '../dtos/signin.dto.js';
import { GenerateTokensProvider } from './generate-tokens.provider.js';
import { HashingProvider } from './hashing.provider.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Provider responsible for verifying user credentials during sign-in
 */
@Injectable()
export class SignInProvider {
  /**
   * Injects UsersService and HashingProvider
   */
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,

    private readonly hashingProvider: HashingProvider,

    private readonly generateTokensProvider: GenerateTokensProvider,
  ) {}

  /**
   * Validates email and password against the stored user hash
   */
  public async signIn(signInDto: SignInDto) {
    const user = await this.usersService.findOneByEmail(signInDto.email);

    let isSamePassword = false;

    try {
      isSamePassword = await this.hashingProvider.comparePassword(
        signInDto.password,
        user.password,
      );
    } catch (error: unknown) {
      throw new RequestTimeoutException(error, {
        description: 'Could not compare passwords',
      });
    }

    if (!isSamePassword) {
      throw new UnauthorizedException('Incorrect Password');
    }

    return await this.generateTokensProvider.generateTokens(user);
  }
}
