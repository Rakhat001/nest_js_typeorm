import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MovieService } from 'movie/movie.service';
import { ReviewDto } from 'review/dto/create-reviews.dto';
import { ReviewEntity } from 'review/entity/review.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(ReviewEntity) private readonly reviewRepository: Repository<ReviewEntity>,
    private readonly movieService: MovieService,
  ) {}

  async create(dto: ReviewDto): Promise<ReviewEntity> {
    const { rating, text } = dto;
    const movie = await this.movieService.findById(dto.movieId);
    const review = this.reviewRepository.create({
      text,
      rating,
      movie,
    });
    return await this.reviewRepository.save(review);
  }
}
