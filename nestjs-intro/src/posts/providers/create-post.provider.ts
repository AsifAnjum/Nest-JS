import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TagsService } from '../../tags/providers/tags.service.js';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';
import { Post } from '../post.entity.js';

/**
 * Provider responsible for creating a blog post linked to its author
 */
@Injectable()
export class CreatePostProvider {
  /**
   * Injects UsersService, TagsService, and PostsRepository
   */
  constructor(
    private readonly usersService: UsersService,
    private readonly tagsService: TagsService,
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  /**
   * Creates a new blog post for the authenticated user
   */
  public async createPost(createPostDto: CreatePostDto, userId: number) {
    const author = await this.usersService.findOneById(userId);

    if (!author) {
      throw new NotFoundException(`Author with ID ${userId} not found`);
    }

    const tags = createPostDto.tags?.length
      ? await this.tagsService.findMultipleTags(createPostDto.tags)
      : [];

    if (
      createPostDto.tags?.length &&
      tags.length !== createPostDto.tags.length
    ) {
      throw new BadRequestException(
        'Please check your tag IDs and ensure they are correct',
      );
    }

    const post = this.postsRepository.create({
      ...createPostDto,
      author,
      tags,
    });

    try {
      return await this.postsRepository.save(post);
    } catch (error: unknown) {
      if ((error as { code?: string })?.code === '23505') {
        throw new ConflictException('A post with this slug already exists');
      }
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }
  }
}
