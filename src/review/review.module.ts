import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActorsEntity } from 'actor/entity/actor.entity';
import { MoviePosterEntity } from 'movie/entities/poster.entity';
import { MovieModule } from 'movie/movie.module';
import { ReviewEntity } from 'review/entity/review.entity';
import { ReviewController } from './review.controller';
import { ReviewService } from './review.service';

@Module({
  controllers: [ReviewController],
  providers: [ReviewService],
  imports: [TypeOrmModule.forFeature([ReviewEntity, ActorsEntity, MoviePosterEntity]), MovieModule],
})
export class ReviewModule {}
