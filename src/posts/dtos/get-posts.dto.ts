import { ApiPropertyOptional, IntersectionType } from '@nestjs/swagger';
import { IsDate, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/pagination/dtos/pagination-query.dto.js';

class GetPostsBaseDto {
  @ApiPropertyOptional({
    description: 'Filter posts published on or after this date',
    example: '2026-12-01T00:00:00.000Z',
  })
  @IsDate()
  @IsOptional()
  startDate?: Date;

  @ApiPropertyOptional({
    description: 'Filter posts published on or before this date',
    example: '2026-12-31T23:59:59.000Z',
  })
  @IsDate()
  @IsOptional()
  endDate?: Date;
}

/**
 * Query DTO for fetching paginated posts with optional date range filters
 */
export class GetPostsDto extends IntersectionType(
  GetPostsBaseDto,
  PaginationQueryDto,
) {}
