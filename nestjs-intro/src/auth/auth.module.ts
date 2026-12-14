import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './providers/auth.service.js';
import { BcryptProvider } from './providers/bcrypt.provider.js';
import { HashingProvider } from './providers/hashing.provider.js';
import { SignInProvider } from './providers/sign-in.provider.js';
import { GenerateTokensProvider } from './providers/generate-tokens.provider.js';
import { RefreshTokensProvider } from './providers/refresh-tokens.provider.js';
import { UsersModule } from '../users/users.module.js';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import jwtConfig from './config/jwt.config.js';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: HashingProvider,
      useClass: BcryptProvider,
    },
    SignInProvider,
    GenerateTokensProvider,
    RefreshTokensProvider,
  ],
  imports: [
    forwardRef(() => UsersModule),
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
  ],
  exports: [AuthService, HashingProvider],
})
export class AuthModule {}
