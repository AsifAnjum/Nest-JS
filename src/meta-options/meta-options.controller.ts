import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MetaOptionsService } from './providers/meta-options.service.js';

/**
 * Controller handling meta-options endpoints
 */
@Controller('meta-options')
@ApiTags('MetaOptions')
export class MetaOptionsController {
  /**
   * Injects MetaOptionsService
   */
  constructor(private readonly metaOptionsService: MetaOptionsService) {}
}
