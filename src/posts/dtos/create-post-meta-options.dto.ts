import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

/**
 * DTO for a single key-value meta option on a blog post
 */
export class CreatePostMetaOptionsDto {
  /** Meta option key */
  @ApiProperty({
    description: 'Meta option key',
    example: 'sidebarEnabled',
  })
  @IsString()
  @IsNotEmpty()
  key: string;

  /** Meta option value */
  @ApiProperty({
    description: 'Meta option value',
    example: true,
  })
  @IsNotEmpty()
  value: unknown;
}
