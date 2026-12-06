import { Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';

/**
 * Service responsible for managing blog posts
 */
@Injectable()
export class PostsService {
  /**
   * Injects UsersService
   */
  constructor(private readonly usersService: UsersService) {}

  /**
   * Finds all posts, optionally attaching user details when userId is provided
   */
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

  /**
   * Creates a new blog post
   */
  public createPost(post: CreatePostDto) {
    return {
      ...post,
      id: 1,
      createdAt: new Date(),
    };
  }
}
