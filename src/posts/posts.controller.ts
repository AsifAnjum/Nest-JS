import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PostsService } from './providers/posts.service.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get('{/:userId}')
  public getPosts(
    @Param('userId', new ParseIntPipe({ optional: true })) userId?: number,
  ) {
    return this.postsService.findAllPostByAUser(userId);
  }
}
