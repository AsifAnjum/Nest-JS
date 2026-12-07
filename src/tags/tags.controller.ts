import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TagsService } from './providers/tags.service.js';

/**
 * Controller handling tag endpoints
 */
@Controller('tags')
@ApiTags('Tags')
export class TagsController {
  /**
   * Injects TagsService
   */
  constructor(private readonly tagsService: TagsService) {}
}
