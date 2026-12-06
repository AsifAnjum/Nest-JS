import { Test, TestingModule } from '@nestjs/testing';
import { PostsController } from './posts.controller.js';
import { PostsService } from './providers/posts.service.js';

describe('PostsController', () => {
  let controller: PostsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostsController],
      providers: [PostsService],
    }).compile();

    controller = module.get<PostsController>(PostsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns posts for a user', () => {
    expect(controller.getPosts(1)).toEqual([
      { userId: 1, title: 'Test Title', content: 'Test Content' },
      { userId: 1, title: 'Test Title 2', content: 'Test Content 2' },
    ]);
  });

  it('returns posts when userId is omitted', () => {
    expect(controller.getPosts()).toEqual([
      { title: 'Test Title', content: 'Test Content' },
      { title: 'Test Title 2', content: 'Test Content 2' },
    ]);
  });
});
