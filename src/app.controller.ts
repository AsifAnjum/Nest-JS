import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

/**
 * Root application controller
 */
@Controller()
export class AppController {
  /**
   * Injects the root application service
   */
  constructor(private readonly appService: AppService) {}
}
