import { Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';

@Injectable()
export class PostsService {
  constructor(private readonly usersService: UsersService) {}

  public findAllPostByAUser(userId?: number) {
    const user =
      userId !== undefined ? this.usersService.findOneById(userId) : undefined;
    return [
      {
        ...(user ? { user } : {}),
        title: 'Test Title',
        content: 'Test Content',
      },
      {
        ...(user ? { user } : {}),
        title: 'Test Title 2',
        content: 'Test Content 2',
      },
    ];
  }

  public createPost(post: CreatePostDto) {
    return {
      ...post,
      id: 1,
      createdAt: new Date(),
    };
  }
}
