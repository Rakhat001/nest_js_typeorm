import { Body, Controller, Post } from '@nestjs/common';
import { ReviewDto } from 'review/dto/create-reviews.dto';
import { ReviewService } from './review.service';

@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  create(@Body() dto: ReviewDto) {
    return this.reviewService.create(dto);
  }
}
