import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { GetUserParamDto } from './dtos/get-user-param.dto.js';
import { GetUsersDto } from './dtos/get-users.dto.js';
import { PatchUserDto } from './dtos/patch-user.dto.js';
import { UsersService } from './providers/users.service.js';
import { UsersController } from './users.controller.js';

describe('UsersController', () => {
  let controller: UsersController;
  const pipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  describe('GetUsersDto & getAllUsers', () => {
    it('applies default limit=10 and page=1 when query is empty', async () => {
      const dto = (await pipe.transform(
        {},
        { type: 'query', metatype: GetUsersDto },
      )) as GetUsersDto;

      expect(dto.limit).toBe(10);
      expect(dto.page).toBe(1);
      expect(controller.getAllUsers(dto)).toEqual([
        { firstName: 'John', email: 'john@doe.com' },
        { firstName: 'Alice', email: 'alice@doe.com' },
      ]);
    });

    it('transforms string query values into numbers', async () => {
      const dto = (await pipe.transform(
        { limit: '20', page: '2' },
        { type: 'query', metatype: GetUsersDto },
      )) as GetUsersDto;

      expect(dto.limit).toBe(20);
      expect(dto.page).toBe(2);
      expect(controller.getAllUsers(dto)).toEqual([
        { firstName: 'John', email: 'john@doe.com' },
        { firstName: 'Alice', email: 'alice@doe.com' },
      ]);
    });

    it('rejects invalid pagination query values', async () => {
      await expect(
        pipe.transform(
          { limit: 'abc' },
          { type: 'query', metatype: GetUsersDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('GetUserParamDto & getUser', () => {
    it('transforms string id param into an integer', async () => {
      const params = (await pipe.transform(
        { id: '1234' },
        { type: 'param', metatype: GetUserParamDto },
      )) as GetUserParamDto;

      expect(params.id).toBe(1234);
      expect(controller.getUser(params)).toEqual({
        id: 1234,
        firstName: 'Alice',
        email: 'alice@doe.com',
      });
    });

    it('rejects non-integer id param', async () => {
      await expect(
        pipe.transform(
          { id: 'abc' },
          { type: 'param', metatype: GetUserParamDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('PatchUserDto & updateUser', () => {
    it('accepts partial user fields while keeping field validators', async () => {
      const body = (await pipe.transform(
        { firstName: 'Jane' },
        { type: 'body', metatype: PatchUserDto },
      )) as PatchUserDto;

      expect(body.firstName).toBe('Jane');
      expect(controller.updateUser(body)).toEqual(body);
    });

    it('rejects invalid partial fields', async () => {
      await expect(
        pipe.transform(
          { email: 'not-an-email' },
          { type: 'body', metatype: PatchUserDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
