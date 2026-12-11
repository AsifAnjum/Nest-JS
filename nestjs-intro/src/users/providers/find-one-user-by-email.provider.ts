import {
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user.entity.js';

/**
 * Provider responsible for finding a user by email address
 */
@Injectable()
export class FindOneUserByEmailProvider {
  /**
   * Injects UserRepository
   */
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  /**
   * Finds a user by email or throws NotFoundException if not found
   */
  public async findOneByEmail(email: string): Promise<User> {
    let user: User | null = null;

    try {
      user = await this.usersRepository.findOneBy({ email });
    } catch (error: unknown) {
      throw new RequestTimeoutException(error, {
        description: 'Could not fetch the user',
      });
    }

    if (!user) {
      throw new NotFoundException('User does not exist');
    }

    return user;
  }
}
