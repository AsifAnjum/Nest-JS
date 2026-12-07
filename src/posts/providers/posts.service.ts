import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MetaOption } from '../../meta-options/meta-option.entity.js';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';
import { Post } from '../post.entity.js';

/**
 * Service responsible for managing blog posts
 */
@Injectable()
export class PostsService {
  /**
   * Injects UsersService, PostsRepository, and MetaOptionsRepository
   */
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    @InjectRepository(MetaOption)
    private readonly metaOptionsRepository: Repository<MetaOption>,
  ) {}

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
   * Creates a new blog post along with optional meta options
   */
  public async createPost(createPostDto: CreatePostDto) {
    const metaOptions = createPostDto.metaOptions
      ? this.metaOptionsRepository.create(createPostDto.metaOptions)
      : null;

    if (metaOptions) {
      await this.metaOptionsRepository.save(metaOptions);
    }

    const post = this.postsRepository.create({
      ...createPostDto,
      metaOptions: metaOptions ?? undefined,
    });

    return await this.postsRepository.save(post);
  }
}
