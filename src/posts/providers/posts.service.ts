import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MetaOption } from '../../meta-options/meta-option.entity.js';
import { TagsService } from '../../tags/providers/tags.service.js';
import { UsersService } from '../../users/providers/users.service.js';
import { CreatePostDto } from '../dtos/create-post.dto.js';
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
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    @InjectRepository(MetaOption)
    private readonly metaOptionsRepository: Repository<MetaOption>,
  ) {}

  /**
   * Finds all posts, optionally filtered by author (userId)
   */
  public async findAllPostByAUser(userId?: number) {
    return await this.postsRepository.find({
      where: userId !== undefined ? { author: { id: userId } } : undefined,
    });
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

    const post = this.postsRepository.create({
      ...createPostDto,
      author,
      tags,
    });

    return await this.postsRepository.save(post);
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
