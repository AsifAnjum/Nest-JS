import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePostMetaOptionsDto {
  @ApiProperty({
    description: 'Meta option key',
    example: 'sidebarEnabled',
  })
  @IsString()
  @IsNotEmpty()
  key: string;

  @ApiProperty({
    description: 'Meta option value',
    example: true,
  })
  @IsNotEmpty()
  value: unknown;
}
