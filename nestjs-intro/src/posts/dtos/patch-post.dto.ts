import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';
import { CreatePostDto } from './create-post.dto.js';

/**
 * DTO for partially updating an existing blog post
 */
export class PatchPostDto extends PartialType(CreatePostDto) {
  /** Numeric ID of the post to update */
  @ApiProperty({
    description: 'The ID of the post that needs to be updated',
    example: 1234,
  })
  @IsInt()
  @IsNotEmpty()
  id: number;
}
