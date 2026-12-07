import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { PostsModule } from './posts/posts.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TagsModule } from './tags/tags.module.js';
import { MetaOptionsModule } from './meta-options/meta-options.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetaOption } from './meta-options/meta-option.entity.js';
import { Post } from './posts/post.entity.js';
import { Tag } from './tags/tag.entity.js';
import { User } from './users/user.entity.js';

@Module({
  imports: [
    UsersModule,
    PostsModule,
    AuthModule,
    TagsModule,
    MetaOptionsModule,
    TypeOrmModule.forRootAsync({
      imports: [],
      inject: [],
      useFactory: () => ({
        type: 'postgres',
        entities: [User, Post, Tag, MetaOption],
        synchronize: true, //! careful only use in dev mode
        port: 5432,
        username: 'postgres',
        password: 'postgres',
        host: 'localhost',
        database: 'nestjs-blog',
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
