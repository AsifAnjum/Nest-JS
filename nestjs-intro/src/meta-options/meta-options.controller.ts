import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePostMetaOptionsDto } from './dtos/create-post-meta-options.dto.js';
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

  /**
   * Create a new meta option record
   */
  @Post()
  @ApiOperation({ summary: 'Create a new meta option' })
  @ApiResponse({ status: 201, description: 'Meta option created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  public create(@Body() createPostMetaOptionsDto: CreatePostMetaOptionsDto) {
    return this.metaOptionsService.create(createPostMetaOptionsDto);
  }
}
