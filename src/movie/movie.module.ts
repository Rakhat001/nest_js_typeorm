import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActorsEntity } from 'actor/entity/actor.entity';
import { MovieEntity } from 'movie/entities/entity';
import { MoviePosterEntity } from 'movie/entities/poster.entity';
import { MovieController } from './movie.controller';
import { MovieService } from './movie.service';

@Module({
  controllers: [MovieController],
  providers: [MovieService],
  exports: [MovieService],
  imports: [TypeOrmModule.forFeature([MovieEntity, ActorsEntity, MoviePosterEntity])],
})
export class MovieModule {}
