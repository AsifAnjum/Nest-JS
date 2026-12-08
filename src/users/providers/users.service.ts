import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { GetUsersDto } from '../dtos/get-users.dto.js';
import { AuthService } from '../../auth/providers/auth.service.js';
import { Repository } from 'typeorm';
import { User } from '../user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dtos/create-user.dto.js';
import { ConfigService, type ConfigType } from '@nestjs/config';
import profileConfig from '../config/profile.config.js';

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
  ) {}

  /**
   * Finds all users with pagination query parameters
   */
  public findAll(query: GetUsersDto) {
    console.log(this.profileConfiguration);
    const env = this.configService.get<string>('DATABASE_USER');
    console.log(env);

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
  public async findOneById(id: number) {
    return await this.userRepository.findOneBy({ id });
  }

  public async createUser(createUserDto: CreateUserDto) {
    const existingUser = await this.userRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    let newUser = this.userRepository.create(createUserDto);

    newUser = await this.userRepository.save(newUser);

    return newUser;
  }
}
