import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsEnum,
  IsInt,
  IsJSON,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { PostStatus } from '../enums/post-status.enum.js';
import { PostType } from '../enums/post-type.enum.js';
import { CreatePostMetaOptionsDto } from '../../meta-options/dtos/create-post-meta-options.dto.js';

/**
 * DTO for creating a new blog post
 */
export class CreatePostDto {
  /** Title of the blog post (4–512 chars) */
  @ApiProperty({
    description: 'Title of the blog post',
    example: 'This is a title',
    minLength: 4,
    maxLength: 512,
  })
  @IsString()
  @MinLength(4)
  @MaxLength(512)
  @IsNotEmpty()
  title: string;

  /** Type of post (post, page, story, series) */
  @ApiProperty({
    enum: PostType,
    description: "Possible values: 'post', 'page', 'story', 'series'",
    example: PostType.POST,
  })
  @IsEnum(PostType)
  @IsNotEmpty()
  postType: PostType;

  /** URL-friendly lowercase hyphenated slug */
  @ApiProperty({
    description: "URL-friendly slug, e.g. 'my-url'",
    example: 'my-blog-post',
    maxLength: 256,
  })
  @IsString()
  @MaxLength(256)
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message:
      'A slug should be all small letters and uses only "-" and without spaces. For example "my-url"',
  })
  slug: string;

  /** Publication status of the post */
  @ApiProperty({
    enum: PostStatus,
    description: "Possible values: 'draft', 'scheduled', 'review', 'published'",
    example: PostStatus.DRAFT,
  })
  @IsEnum(PostStatus)
  @IsNotEmpty()
  status: PostStatus;

  /** Optional post body content */
  @ApiPropertyOptional({
    description: 'Content of the post',
    example: 'The post content',
  })
  @IsString()
  @IsOptional()
  content?: string;

  /** Optional serialized JSON-LD schema */
  @ApiPropertyOptional({
    description: 'Serialized JSON schema object',
    example: '{"@context":"https://schema.org","@type":"Person"}',
  })
  @IsOptional()
  @IsJSON()
  schema?: string;

  /** Optional featured image URL */
  @ApiPropertyOptional({
    description: 'Featured image URL for the blog post',
    example: 'https://example.com/images/featured.jpg',
    maxLength: 1024,
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(1024)
  featuredImageUrl?: string;

  /** Optional publication date */
  @ApiPropertyOptional({
    description: 'The date on which the blog post is published',
    example: '2026-12-06T12:00:00.000Z',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  publishOn?: Date;

  /** Optional array of tag strings */
  @ApiPropertyOptional({
    description: 'Array of tags passed as string values',
    example: ['nestjs', 'typescript'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MinLength(3, { each: true })
  tags?: string[];

  /** Optional meta options JSON payload */
  @ApiPropertyOptional({
    description: 'Meta options for the post',
    type: () => CreatePostMetaOptionsDto,
    nullable: true,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => CreatePostMetaOptionsDto)
  metaOptions?: CreatePostMetaOptionsDto | null;

  /** ID of the user who authored the post */
  @ApiProperty({
    type: 'integer',
    required: true,
    example: 1,
    description: 'ID of the author (User)',
  })
  @IsInt()
  @IsNotEmpty()
  authorId: number;
}
