import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, ValidateNested } from 'class-validator';
import { CreateUserDto } from './create-user.dto.js';

/**
 * DTO for creating multiple users in a single transaction
 */
export class CreateManyUsersDto {
  @ApiProperty({
    type: [CreateUserDto],
    description: 'Array of users to create',
  })
  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateUserDto)
  users: CreateUserDto[];
}
