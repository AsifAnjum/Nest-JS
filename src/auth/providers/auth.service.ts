import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';

type WrapperType<T> = T;

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: WrapperType<UsersService>,
  ) {}

  public login(email: string, password: string, id: number) {
    const user = this.usersService.findOneById(1);
    return 'Sample_token';
  }

  public isAuth() {
    return true;
  }
}
