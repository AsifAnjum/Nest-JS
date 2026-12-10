import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

/**
 * DTO for creating a new user
 */
export class CreateUserDto {
  /** User first name (3–96 chars) */
  @ApiProperty({
    description: 'User first name',
    example: 'John',
    minLength: 3,
    maxLength: 96,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'First name must be at least 3 characters long' })
  @MaxLength(96, { message: 'First name cannot exceed 96 characters' })
  firstName: string;

  /** Optional user last name (3–96 chars) */
  @ApiPropertyOptional({
    description: 'User last name',
    example: 'Doe',
    minLength: 3,
    maxLength: 96,
  })
  @IsString()
  @IsOptional()
  @MinLength(3, { message: 'Last name must be at least 3 characters long' })
  @MaxLength(96, { message: 'Last name cannot exceed 96 characters' })
  lastName?: string;

  /** User email address */
  @ApiProperty({
    description: 'User email address',
    example: 'john@doe.com',
  })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  email: string;

  /** User password (4–32 chars, must include letter, number, and special char) */
  @ApiProperty({
    description:
      'Password (4-32 chars, must include a letter, number, and special character)',
    example: 'Password1!',
    minLength: 4,
    maxLength: 32,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(4, { message: 'Password must be at least 4 characters long' })
  @MaxLength(32, { message: 'Password cannot exceed 32 characters' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).+$/, {
    message:
      'Password must contain at least one letter, one number, and one special character (@$!%*#?&)',
  })
  password: string;
}
