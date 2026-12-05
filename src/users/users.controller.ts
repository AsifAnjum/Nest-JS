import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Headers,
  Ip,
  Param,
  ParseIntPipe,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto.js';

@Controller('users')
export class UsersController {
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
  public getAllUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    return `Users hit Limit:${limit} page:${page}`;
    {
    }
  }
  @Get(':id')
  public getUser(@Param('id', ParseIntPipe) id: number) {
    return `Get User by ID ${id}`;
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
}
