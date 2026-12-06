import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { GetUsersDto } from '../dtos/get-users.dto.js';
import { AuthService } from '../../auth/providers/auth.service.js';

type WrapperType<T> = T;

@Injectable()
export class UsersService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: WrapperType<AuthService>,
  ) {}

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

  public findOneById(id: number) {
    return {
      id,
      firstName: 'Alice',
      email: 'alice@doe.com',
    };
  }
}
