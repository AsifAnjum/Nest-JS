import { Injectable } from '@nestjs/common';
import { GetUsersDto } from '../dtos/get-users.dto.js';

@Injectable()
export class UsersService {
  public findAll(query: GetUsersDto) {
    console.log(query);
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
