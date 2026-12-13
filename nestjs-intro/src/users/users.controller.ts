import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateManyUsersDto } from './dtos/create-many-users.dto.js';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { GetUserParamDto } from './dtos/get-user-param.dto.js';
import { GetUsersDto } from './dtos/get-users.dto.js';
import { PatchUserDto } from './dtos/patch-user.dto.js';
import { UsersService } from './providers/users.service.js';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { AuthType } from '../auth/enums/auth-type.enum.js';

/**
 * Controller handling user CRUD endpoints
 */
@Controller('users')
@ApiTags('Users')
export class UsersController {
  /**
   * Injects UsersService
   */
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
  @ApiOperation({ summary: 'Fetch a list of registered users' })
  @ApiResponse({
    status: 200,
    description: 'Users fetched successfully based on the query',
  })
  public getAllUsers(@Query() query: GetUsersDto) {
    return this.userService.findAll(query);
  }
  /**
   * Fetch a single user by ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'Fetch a single user by ID' })
  @ApiResponse({ status: 200, description: 'User fetched successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  public getUser(@Param() params: GetUserParamDto) {
    return this.userService.findOneById(params.id);
  }

  /**
   * Create a new user
   */
  @Auth(AuthType.None)
  @Post('/')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  @ApiResponse({ status: 409, description: 'User already exists' })
  public createUsers(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  /**
   * Create multiple users in a single transaction
   */
  @Post('create-many')
  @ApiOperation({ summary: 'Create multiple users in a single transaction' })
  @ApiResponse({ status: 201, description: 'Users created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  @ApiResponse({
    status: 409,
    description: 'Duplicate email in transaction',
  })
  public createManyUsers(@Body() createManyUsersDto: CreateManyUsersDto) {
    return this.userService.createMany(createManyUsersDto);
  }

  /**
   * Partially update an existing user
   */
  @Patch()
  @ApiOperation({ summary: 'Update an existing user' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  public updateUser(@Body() patchUserDto: PatchUserDto) {
    return patchUserDto;
  }
}
