import {
  forwardRef,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { GetUsersDto } from '../dtos/get-users.dto.js';
import { AuthService } from '../../auth/providers/auth.service.js';
import { Repository } from 'typeorm';
import { User } from '../user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateManyUsersDto } from '../dtos/create-many-users.dto.js';
import { CreateUserDto } from '../dtos/create-user.dto.js';
import { ConfigService, type ConfigType } from '@nestjs/config';
import profileConfig from '../config/profile.config.js';
import { UsersCreateManyProvider } from './users-create-many.provider.js';
import { CreateUserProvider } from './create-user.provider.js';
import { FindOneUserByEmailProvider } from './find-one-user-by-email.provider.js';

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

    @InjectRepository(User)
    private userRepository: Repository<User>,

    private readonly configService: ConfigService,

    @Inject(profileConfig.KEY)
    private readonly profileConfiguration: ConfigType<typeof profileConfig>,

    private readonly usersCreateManyProvider: UsersCreateManyProvider,

    private readonly createUserProvider: CreateUserProvider,

    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,
  ) {}

  /**
   * Finds all users with pagination query parameters
   */
  public findAll(_query: GetUsersDto) {
    throw new HttpException(
      {
        status: HttpStatus.MOVED_PERMANENTLY,
        error: 'The API endpoint does not exist',
        fileName: 'users.service.ts',
        lineNumber: 49,
      },
      HttpStatus.MOVED_PERMANENTLY,
      {
        cause: new Error(),
        description: 'Occurred because the API endpoint was permanently moved',
      },
    );
  }

  /**
   * Finds a single user by numeric ID
   */
  public async findOneById(id: number) {
    let user: User | null = null;

    try {
      user = await this.userRepository.findOneBy({ id });
    } catch {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }

    if (!user) {
      throw new NotFoundException(`User with ID ${id} does not exist`);
    }

    return user;
  }

  /**
   * Stores the hashed refresh token for a user
   */
  public async updateHashedRefreshToken(
    userId: number,
    hashedRefreshToken: string,
  ) {
    try {
      await this.userRepository.update(userId, { hashedRefreshToken });
    } catch {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }
  }

  /**
   * Delegates user creation to CreateUserProvider
   */
  public async createUser(createUserDto: CreateUserDto) {
    return await this.createUserProvider.createUser(createUserDto);
  }

  /**
   * Delegates email lookup to FindOneUserByEmailProvider
   */
  public async findOneByEmail(email: string) {
    return await this.findOneUserByEmailProvider.findOneByEmail(email);
  }

  /**
   * Delegates bulk user creation to UsersCreateManyProvider
   */
  public async createMany(createManyUsersDto: CreateManyUsersDto) {
    return await this.usersCreateManyProvider.createMany(createManyUsersDto);
  }
}
