import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PostsService } from './providers/posts.service.js';
import { CreatePostDto } from './dtos/create-post.dto.js';
import { ActiveUser } from '../auth/decorators/active-user.decorator.js';
import { GetPostsDto } from './dtos/get-posts.dto.js';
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
    @Query() postQuery?: GetPostsDto,
  ) {
    return this.postsService.findAllPostByAUser(postQuery ?? {}, userId);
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
  @ApiResponse({ status: 404, description: 'Author not found' })
  @ApiResponse({
    status: 409,
    description: 'A post with this slug already exists',
  })
  public createPost(
    @Body() body: CreatePostDto,
    @ActiveUser('sub') userId: number,
  ) {
    return this.postsService.createPost(body, userId);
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
  @ApiResponse({ status: 404, description: 'Post not found' })
  @ApiResponse({
    status: 409,
    description: 'A post with this slug already exists',
  })
  public updatePost(@Body() patchPostDto: PatchPostDto) {
    return this.postsService.update(patchPostDto);
  }

  /**
   * Delete a blog post by ID
   */
  @Delete()
  @ApiOperation({ summary: 'Delete a blog post by ID' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: Number,
    description: 'ID of the post to delete',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Post deleted successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  public deletePost(@Query('id', ParseIntPipe) id: number) {
    return this.postsService.delete(id);
  }
}
