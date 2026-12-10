import { ApiProperty } from '@nestjs/swagger';
import { IsJSON, IsNotEmpty } from 'class-validator';

/**
 * DTO for creating post meta options
 */
export class CreatePostMetaOptionsDto {
  @ApiProperty({
    description: 'Serialized JSON string of post meta options',
    example: '{"sidebarEnabled":true,"footerActive":true}',
  })
  @IsNotEmpty()
  @IsJSON()
  metaValue: string;
}
