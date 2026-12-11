import {
  Body,
  Controller,
  Delete,
  Get,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateTagDto } from './dtos/create-tag.dto.js';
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

  /**
   * Fetch all tags
   */
  @Get()
  @ApiOperation({ summary: 'Fetch all tags' })
  @ApiResponse({ status: 200, description: 'Tags fetched successfully' })
  public findAll() {
    return this.tagsService.findAll();
  }

  /**
   * Create a new tag
   */
  @Post()
  @ApiOperation({ summary: 'Create a new tag' })
  @ApiResponse({ status: 201, description: 'Tag created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  @ApiResponse({
    status: 409,
    description: 'Tag with this name or slug already exists',
  })
  public create(@Body() createTagDto: CreateTagDto) {
    return this.tagsService.create(createTagDto);
  }

  /**
   * Delete a tag by ID
   */
  @Delete()
  @ApiOperation({ summary: 'Delete a tag by ID' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: Number,
    description: 'ID of the tag to delete',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Tag deleted successfully' })
  @ApiResponse({ status: 404, description: 'Tag not found' })
  public delete(@Query('id', ParseIntPipe) id: number) {
    return this.tagsService.delete(id);
  }

  /**
   * Soft-delete a tag by ID
   */
  @Delete('soft-delete')
  @ApiOperation({ summary: 'Soft-delete a tag by ID' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: Number,
    description: 'ID of the tag to soft-delete',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Tag soft-deleted successfully' })
  @ApiResponse({ status: 404, description: 'Tag not found' })
  public softDelete(@Query('id', ParseIntPipe) id: number) {
    return this.tagsService.softDelete(id);
  }
}
