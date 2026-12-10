import { Injectable } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { HashingProvider } from './hashing.provider.js';

/**
 * Bcrypt implementation of HashingProvider
 */
@Injectable()
export class BcryptProvider implements HashingProvider {
  public async hashPassword(data: string | Buffer): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(data, salt);
  }

  public comparePassword(
    data: string | Buffer,
    encrypted: string,
  ): Promise<boolean> {
    return bcrypt.compare(data, encrypted);
  }
}
