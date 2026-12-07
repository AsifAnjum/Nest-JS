import { Injectable, NotFoundException } from '@nestjs/common';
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
   * Finds all posts (metaOptions are loaded automatically via eager: true)
   */
  public async findAllPostByAUser(_userId?: number) {
    return await this.postsRepository.find();
  }

  /**
   * Creates a new blog post (metaOptions are saved automatically via cascade)
   */
  public async createPost(createPostDto: CreatePostDto) {
    const post = this.postsRepository.create(createPostDto);
    return await this.postsRepository.save(post);
  }

  /**
   * Deletes a post by ID along with its associated meta options
   */
  public async delete(id: number) {
    const post = await this.postsRepository.findOneBy({ id });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    await this.postsRepository.delete(id);

    if (post.metaOptions) {
      await this.metaOptionsRepository.delete(post.metaOptions.id);
    }

    return { deleted: true, id };
  }
}
