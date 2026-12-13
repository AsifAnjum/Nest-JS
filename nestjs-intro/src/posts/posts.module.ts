import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsController } from './posts.controller.js';
import { PostsService } from './providers/posts.service.js';
import { CreatePostProvider } from './providers/create-post.provider.js';
import { UsersModule } from '../users/users.module.js';
import { PaginationModule } from '../common/pagination/pagination.module.js';
import { MetaOption } from '../meta-options/meta-option.entity.js';
import { TagsModule } from '../tags/tags.module.js';
import { Post } from './post.entity.js';

@Module({
  controllers: [PostsController],
  providers: [PostsService, CreatePostProvider],
  imports: [
    UsersModule,
    TagsModule,
    PaginationModule,
    TypeOrmModule.forFeature([Post, MetaOption]),
  ],
})
export class PostsModule {}
