import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RefreshTokenDto } from './dtos/refresh-token.dto.js';
import { SignInDto } from './dtos/signin.dto.js';
import { AuthService } from './providers/auth.service.js';
import { Auth } from './decorators/auth.decorator.js';
import { AuthType } from './enums/auth-type.enum.js';

/**
 * Controller handling authentication endpoints
 */
@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  /**
   * Injects AuthService
   */
  constructor(private readonly authService: AuthService) {}

  /**
   * Sign in an existing user
   */
  @Auth(AuthType.None)
  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign in with email and password' })
  @ApiResponse({ status: 200, description: 'User signed in successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  @ApiResponse({ status: 401, description: 'Incorrect password' })
  @ApiResponse({ status: 404, description: 'User does not exist' })
  public signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  /**
   * Exchange a valid refresh token for a new token pair
   */
  @Auth(AuthType.None)
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access and refresh tokens' })
  @ApiResponse({ status: 200, description: 'Tokens refreshed successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  @ApiResponse({ status: 401, description: 'Invalid or revoked refresh token' })
  public refreshTokens(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }
}
