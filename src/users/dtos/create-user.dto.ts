import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'First name must be at least 3 characters long' })
  @MaxLength(96, { message: 'First name cannot exceed 96 characters' })
  firstName: string;

  @IsString()
  @IsOptional()
  @MinLength(3, { message: 'Last name must be at least 3 characters long' })
  @MaxLength(96, { message: 'Last name cannot exceed 96 characters' })
  lastName?: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  email: string;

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
