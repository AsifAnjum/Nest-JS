import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HashingProvider } from '../../auth/providers/hashing.provider.js';
import { CreateUserDto } from '../dtos/create-user.dto.js';
import { User } from '../user.entity.js';

/**
 * Helper wrapper type to avoid circular ESM metadata issues with forwardRef
 */
type WrapperType<T> = T;

/**
 * Provider responsible for creating a single user with a hashed password
 */
@Injectable()
export class CreateUserProvider {
  /**
   * Injects UserRepository and HashingProvider
   */
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    @Inject(forwardRef(() => HashingProvider))
    private readonly hashingProvider: WrapperType<HashingProvider>,
  ) {}

  /**
   * Creates a new user after checking for duplicate email and hashing the password
   */
  public async createUser(createUserDto: CreateUserDto) {
    let existingUser: User | null = null;

    try {
      existingUser = await this.usersRepository.findOne({
        where: { email: createUserDto.email },
      });
    } catch {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }

    if (existingUser) {
      throw new BadRequestException(
        'The user already exists, please check your email.',
      );
    }

    const hashedPassword = await this.hashingProvider.hashPassword(
      createUserDto.password,
    );

    let newUser = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    try {
      newUser = await this.usersRepository.save(newUser);
    } catch {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }

    return newUser;
  }
}
