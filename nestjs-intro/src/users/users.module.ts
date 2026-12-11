import { Module, forwardRef } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller.js';
import { UsersService } from './providers/users.service.js';
import { UsersCreateManyProvider } from './providers/users-create-many.provider.js';
import { CreateUserProvider } from './providers/create-user.provider.js';
import { FindOneUserByEmailProvider } from './providers/find-one-user-by-email.provider.js';
import { AuthModule } from '../auth/auth.module.js';
import { User } from './user.entity.js';
import profileConfig from './config/profile.config.js';
import jwtConfig from '../auth/config/jwt.config.js';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersCreateManyProvider,
    CreateUserProvider,
    FindOneUserByEmailProvider,
  ],
  exports: [UsersService],
  imports: [
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([User]),
    ConfigModule.forFeature(profileConfig),
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
  ],
})
export class UsersModule {}
