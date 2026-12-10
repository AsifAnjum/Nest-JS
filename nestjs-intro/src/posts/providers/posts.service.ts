import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  FindOptionsWhere,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { PaginationProvider } from '../../common/pagination/providers/pagination.provider.js';
import { Paginated } from '../../common/pagination/interfaces/paginated.interface.js';
import { MetaOption } from '../../meta-options/meta-option.entity.js';
import { TagsService } from '../../tags/providers/tags.service.js';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';
import { GetPostsDto } from '../dtos/get-posts.dto.js';
import { PatchPostDto } from '../dtos/patch-post.dto.js';
import { Post } from '../post.entity.js';

/**
 * Service responsible for managing blog posts
 */
@Injectable()
export class PostsService {
  /**
   * Injects UsersService, TagsService, PostsRepository, and MetaOptionsRepository
   */
  constructor(
    private readonly usersService: UsersService,
    private readonly tagsService: TagsService,
    private readonly paginationProvider: PaginationProvider,
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    @InjectRepository(MetaOption)
    private readonly metaOptionsRepository: Repository<MetaOption>,
  ) {}

  /**
   * Finds paginated posts, optionally filtered by author (userId) and publishOn date range
   */
  public async findAllPostByAUser(
    postQuery: GetPostsDto,
    userId?: number,
  ): Promise<Paginated<Post>> {
    const where: FindOptionsWhere<Post> = {};

    if (userId !== undefined) {
      where.author = { id: userId };
    }

    if (postQuery.startDate && postQuery.endDate) {
      where.publishOn = Between(postQuery.startDate, postQuery.endDate);
    } else if (postQuery.startDate) {
      where.publishOn = MoreThanOrEqual(postQuery.startDate);
    } else if (postQuery.endDate) {
      where.publishOn = LessThanOrEqual(postQuery.endDate);
    }

    return await this.paginationProvider.paginateQuery(
      {
        limit: postQuery.limit,
        page: postQuery.page,
      },
      this.postsRepository,
      where,
    );
  }

  /**
   * Creates a new blog post linked to its author (metaOptions are saved automatically via cascade)
   */
  public async createPost(createPostDto: CreatePostDto) {
    const author = await this.usersService.findOneById(createPostDto.authorId);

    if (!author) {
      throw new NotFoundException(
        `Author with ID ${createPostDto.authorId} not found`,
      );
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

  /**
   * Updates an existing blog post and its tags
   */
  public async update(patchPostDto: PatchPostDto) {
    const post = await this.postsRepository.findOneBy({ id: patchPostDto.id });

    if (!post) {
      throw new NotFoundException(`Post with ID ${patchPostDto.id} not found`);
    }

    if (patchPostDto.tags) {
      const tags = await this.tagsService.findMultipleTags(patchPostDto.tags);
      if (tags.length !== patchPostDto.tags.length) {
        throw new BadRequestException(
          'Please check your tag IDs and ensure they are correct',
        );
      }
      post.tags = tags;
    }

    post.title = patchPostDto.title ?? post.title;
    post.content = patchPostDto.content ?? post.content;
    post.status = patchPostDto.status ?? post.status;
    post.postType = patchPostDto.postType ?? post.postType;
    post.slug = patchPostDto.slug ?? post.slug;
    post.featuredImageUrl =
      patchPostDto.featuredImageUrl ?? post.featuredImageUrl;
    post.publishOn = patchPostDto.publishOn ?? post.publishOn;
    post.schema = patchPostDto.schema ?? post.schema;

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

  /**
   * Deletes a post by ID (associated metaOptions are deleted automatically via ON DELETE CASCADE)
   */
  public async delete(id: number) {
    const result = await this.postsRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return { deleted: true, id };
  }
}
