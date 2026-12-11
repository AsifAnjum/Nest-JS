import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

/**
 * DTO for signing in an existing user
 */
export class SignInDto {
  @ApiProperty({
    description: 'User email address',
    example: 'mark.zuck@example.com',
  })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'Password1!',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
