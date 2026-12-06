import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PostsService } from './providers/posts.service.js';
import { CreatePostDto } from './dtos/create-post.dto.js';

@Controller('posts')
@ApiTags('Posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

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

  @Post()
  public createPost(@Body() body: CreatePostDto) {
    return this.postsService.createPost(body);
  }
}
