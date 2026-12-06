import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PostsService } from './providers/posts.service.js';
import { CreatePostDto } from './dtos/create-post.dto.js';
import { PatchPostDto } from './dtos/patch-post.dto.js';

/**
 * Controller handling blog post endpoints
 */
@Controller('posts')
@ApiTags('Posts')
export class PostsController {
  /**
   * Injects PostsService
   */
  constructor(private readonly postsService: PostsService) {}

  /**
   * Fetch posts, optionally filtered by user ID
   */
  @Get('{/:userId}')
  @ApiOperation({ summary: 'Fetch posts, optionally filtered by user ID' })
  @ApiParam({
    name: 'userId',
    required: false,
    type: Number,
    description: 'Optional user ID to filter posts',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Posts fetched successfully' })
  public getPosts(
    @Param('userId', new ParseIntPipe({ optional: true })) userId?: number,
  ) {
    return this.postsService.findAllPostByAUser(userId);
  }

  /**
   * Create a new blog post
   */
  @Post()
  @ApiOperation({ summary: 'Create a new blog post' })
  @ApiResponse({
    status: 201,
    description: 'You get a 201 response if your post is created successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  public createPost(@Body() body: CreatePostDto) {
    return this.postsService.createPost(body);
  }

  /**
   * Update an existing blog post
   */
  @Patch()
  @ApiOperation({ summary: 'Update an existing blog post' })
  @ApiResponse({
    status: 200,
    description: 'A 200 response if the post is updated successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid request payload' })
  public updatePost(@Body() patchPostDto: PatchPostDto) {
    return patchPostDto;
  }
}
