import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { PostStatus } from '../enums/post-status.enum.js';
import { PostType } from '../enums/post-type.enum.js';
import { CreatePostMetaOptionsDto } from '../../meta-options/dtos/create-post-meta-options.dto.js';
import { CreatePostDto } from './create-post.dto.js';

describe('CreatePostDto', () => {
  const pipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  });

  const validPayload = {
    title: 'My First Post',
    postType: PostType.POST,
    slug: 'my-first-post',
    status: PostStatus.DRAFT,
    content: 'Post body content',
    schema: '{"@context":"https://schema.org"}',
    featuredImageUrl: 'https://example.com/image.png',
    publishOn: '2026-12-06T12:00:00.000Z',
    tags: ['nestjs', 'typescript'],
    metaOptions: { metaValue: '{"sidebarEnabled":true}' },
    authorId: 1,
  };

  it('validates and transforms a valid post payload', async () => {
    const dto = (await pipe.transform(validPayload, {
      type: 'body',
      metatype: CreatePostDto,
    })) as CreatePostDto;

    expect(dto).toBeInstanceOf(CreatePostDto);
    expect(dto.publishOn).toBeInstanceOf(Date);
    expect(dto.metaOptions).toBeInstanceOf(CreatePostMetaOptionsDto);
  });

  it('allows omitting publishOn (e.g. for draft posts)', async () => {
    const { publishOn: _, ...draftPayload } = validPayload;
    const dto = (await pipe.transform(draftPayload, {
      type: 'body',
      metatype: CreatePostDto,
    })) as CreatePostDto;

    expect(dto.publishOn).toBeUndefined();
  });

  it('rejects invalid enum, slug, or nested metaOptions', async () => {
    await expect(
      pipe.transform(
        { ...validPayload, slug: 'Invalid Slug!' },
        { type: 'body', metatype: CreatePostDto },
      ),
    ).rejects.toThrow(BadRequestException);

    await expect(
      pipe.transform(
        { ...validPayload, metaOptions: { metaValue: 'not-json' } },
        { type: 'body', metatype: CreatePostDto },
      ),
    ).rejects.toThrow(BadRequestException);
  });
});
