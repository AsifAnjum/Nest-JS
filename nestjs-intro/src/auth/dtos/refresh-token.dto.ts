import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

/**
 * DTO for exchanging a refresh token for new tokens
 */
export class RefreshTokenDto {
  @ApiProperty({
    description: 'The refresh token issued during sign-in',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
