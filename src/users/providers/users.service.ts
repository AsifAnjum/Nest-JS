import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { GetUsersDto } from '../dtos/get-users.dto.js';
import { AuthService } from '../../auth/providers/auth.service.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Service responsible for managing users
 */
@Injectable()
export class UsersService {
  /**
   * Injects AuthService via forwardRef to handle circular dependency
   */
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: WrapperType<AuthService>,
  ) {}

  /**
   * Finds all users with pagination query parameters
   */
  public findAll(query: GetUsersDto) {
    const isAuth = this.authService.isAuth();
    console.log(isAuth);
    return [
      {
        firstName: 'John',
        email: 'john@doe.com',
      },
      {
        firstName: 'Alice',
        email: 'alice@doe.com',
      },
    ];
  }

  /**
   * Finds a single user by numeric ID
   */
  public findOneById(id: number) {
    return {
      id,
      firstName: 'Alice',
      email: 'alice@doe.com',
    };
  }
}
