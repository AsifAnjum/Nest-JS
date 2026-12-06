import {
  Body,
  Controller,
  Get,
  Headers,
  Ip,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { GetUserParamDto } from './dtos/get-user-param.dto.js';
import { GetUsersDto } from './dtos/get-users.dto.js';
import { PatchUserDto } from './dtos/patch-user.dto.js';
import { UsersService } from './providers/users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  /**
   * Final Endpoint = /users/{id}?limit=10&page=1
   * Param id - optional, integer, cannot have a default value
   * Query limit - integer, default 10
   * Query page - integer, default value 1
   *
   * => USE CASES
   *
   * /users/ -> return all users with default pagination
   * /users/1233 -> returns one user whose id is 1234
   * /users?limit=10&page=2 -> returns page 2 with limit of pagination 10
   */
  @Get('/')
  public getAllUsers(@Query() query: GetUsersDto) {
    return this.userService.findAll(query);
  }
  @Get(':id')
  public getUser(@Param() params: GetUserParamDto) {
    return this.userService.findOneById(params.id);
  }

  @Post('/')
  public createUsers(
    @Body() request: CreateUserDto,
    @Headers() headers: any,
    @Ip() ip: any,
  ) {
    console.log(headers);
    console.log(ip);
    return `User post method hit ${JSON.stringify(request)}`;
  }

  @Patch()
  public updateUser(@Body() patchUserDto: PatchUserDto) {
    return patchUserDto;
  }
}
