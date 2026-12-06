import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';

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
   * Injects UsersService via forwardRef to handle circular dependency
   */
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,
  ) {}

  /**
   * Authenticates a user and returns a sample token
   */
  public login(email: string, password: string, id: number) {
    const user = this.usersService.findOneById(1);
    return 'Sample_token';
  }

  /**
   * Checks whether the current request is authenticated
   */
  public isAuth() {
    return true;
  }
}
