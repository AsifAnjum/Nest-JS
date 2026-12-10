import { Injectable } from '@nestjs/common';

/**
 * Root application service
 */
@Injectable()
export class AppService {
  /**
   * Returns a greeting message
   */
  getHello(): string {
    return 'Hello World!';
  }
}
