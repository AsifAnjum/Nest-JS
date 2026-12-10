import { Injectable } from '@nestjs/common';

/**
 * Abstract hashing provider contract for password hashing and comparison
 */
@Injectable()
export abstract class HashingProvider {
  abstract hashPassword(data: string | Buffer): Promise<string>;

  abstract comparePassword(
    data: string | Buffer,
    encrypted: string,
  ): Promise<boolean>;
}
