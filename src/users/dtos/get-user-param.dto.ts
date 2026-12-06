import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

/**
 * Route parameter DTO for fetching a single user
 */
export class GetUserParamDto {
  /** Numeric user ID */
  @ApiProperty({
    description: 'Get user with a specific id',
    example: 1234,
  })
  @Type(() => Number)
  @IsInt()
  id: number;
}
