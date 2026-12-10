import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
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
}
