import {
  ConflictException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateTagDto } from '../dtos/create-tag.dto.js';
import { Tag } from '../tag.entity.js';

/**
 * Service responsible for managing tags
 */
@Injectable()
export class TagsService {
  /**
   * Injects TagsRepository
   */
  constructor(
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  /**
   * Creates and saves a new tag
   */
  public async create(createTagDto: CreateTagDto) {
    const tag = this.tagsRepository.create(createTagDto);

    try {
      return await this.tagsRepository.save(tag);
    } catch (error: unknown) {
      if ((error as { code?: string })?.code === '23505') {
        throw new ConflictException(
          'Tag with this name or slug already exists',
        );
      }
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        { description: 'Error connecting to the database' },
      );
    }
  }

  /**
   * Finds all tags
   */
  public async findAll() {
    return await this.tagsRepository.find();
  }

  /**
   * Finds multiple tags by their numeric IDs
   */
  public async findMultipleTags(tags: number[]) {
    return await this.tagsRepository.find({
      where: {
        id: In(tags),
      },
    });
  }

  /**
   * Deletes a tag by ID
   */
  public async delete(id: number) {
    const result = await this.tagsRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException(`Tag with ID ${id} not found`);
    }

    return { deleted: true, id };
  }

  /**
   * Soft-deletes a tag by ID (sets deletedAt timestamp)
   */
  public async softDelete(id: number) {
    const result = await this.tagsRepository.softDelete(id);

    if (!result.affected) {
      throw new NotFoundException(`Tag with ID ${id} not found`);
    }

    return { deleted: true, id };
  }
}
