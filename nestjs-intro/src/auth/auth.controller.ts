import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SignInDto } from './dtos/signin.dto.js';
import { AuthService } from './providers/auth.service.js';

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
}
