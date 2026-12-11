import {
  ConflictException,
  Injectable,
  Logger,
  RequestTimeoutException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateManyUsersDto } from '../dtos/create-many-users.dto.js';
import { User } from '../user.entity.js';

/**
 * Provider responsible for creating multiple users inside a single transaction
 */
@Injectable()
export class UsersCreateManyProvider {
  private readonly logger = new Logger(UsersCreateManyProvider.name);

  /**
   * Injects TypeORM DataSource
   */
  constructor(private readonly dataSource: DataSource) {}

  /**
   * Creates multiple users atomically using an explicit QueryRunner transaction
   */
  public async createMany(createManyUsersDto: CreateManyUsersDto) {
    const newUsers: User[] = [];

    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
    } catch {
      throw new RequestTimeoutException('Could not connect to the database');
    }

    try {
      for (const user of createManyUsersDto.users) {
        const newUser = queryRunner.manager.create(User, user);
        const result = await queryRunner.manager.save(newUser);
        newUsers.push(result);
      }

      await queryRunner.commitTransaction();
    } catch (error: unknown) {
      await queryRunner.rollbackTransaction();
      if ((error as { code?: string })?.code === '23505') {
        throw new ConflictException(
          'One or more users already exist with the provided email',
        );
      }
      throw new RequestTimeoutException('Could not complete the transaction', {
        description: String(error),
      });
    } finally {
      try {
        await queryRunner.release();
      } catch (error: unknown) {
        this.logger.error('Could not release the database connection', error);
      }
    }

    return { users: newUsers };
  }
}
