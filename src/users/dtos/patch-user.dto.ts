import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto.js';

/**
 * DTO for partially updating an existing user
 */
export class PatchUserDto extends PartialType(CreateUserDto) {}
