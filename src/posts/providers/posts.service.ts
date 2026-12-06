import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  public findAllPostByAUser(userId?: number) {
    return [
      {
        ...(userId !== undefined ? { userId } : {}),
        title: 'Test Title',
        content: 'Test Content',
      },
      {
        ...(userId !== undefined ? { userId } : {}),
        title: 'Test Title 2',
        content: 'Test Content 2',
      },
    ];
  }
}
