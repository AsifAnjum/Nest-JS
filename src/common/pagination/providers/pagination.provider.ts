import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';
import { FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';
import { PaginationQueryDto } from '../dtos/pagination-query.dto.js';
import { Paginated } from '../interfaces/paginated.interface.js';

/**
 * Reusable provider for paginating TypeORM repository queries
 */
@Injectable()
export class PaginationProvider {
  /**
   * Injects the current HTTP request to build pagination links
   */
  constructor(
    @Inject(REQUEST)
    private readonly request: Request,
  ) {}

  /**
   * Executes a paginated query against any TypeORM repository
   */
  public async paginateQuery<T extends ObjectLiteral>(
    paginationQuery: PaginationQueryDto,
    repository: Repository<T>,
    where?: FindOptionsWhere<T>,
  ): Promise<Paginated<T>> {
    const limit = paginationQuery.limit ?? 10;
    const page = paginationQuery.page ?? 1;

    const results = await repository.find({
      where,
      skip: (page - 1) * limit,
      take: limit,
    });

    const baseURL = `${this.request.protocol}://${this.request.headers.host ?? 'localhost'}/`;
    const buildLink = (targetPage: number) => {
      const url = new URL(this.request.url, baseURL);
      url.searchParams.set('limit', String(limit));
      url.searchParams.set('page', String(targetPage));
      return url.toString();
    };

    const totalItems = await repository.count({ where });
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));
    const nextPage = page >= totalPages ? totalPages : page + 1;
    const previousPage = page <= 1 ? 1 : page - 1;

    return {
      data: results,
      meta: {
        itemsPerPage: limit,
        totalItems,
        currentPage: page,
        totalPages,
      },
      links: {
        first: buildLink(1),
        last: buildLink(totalPages),
        current: buildLink(page),
        next: buildLink(nextPage),
        previous: buildLink(previousPage),
      },
    };
  }
}
