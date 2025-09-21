import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateMovieDto } from 'movie/dto/create-movie.dto';
import { MovieService } from './movie.service';

@Controller({
  path: 'movies',
})
export class MovieController {
  constructor(private readonly movieService: MovieService) {}
  @Get()
  findAll() {
    return this.movieService.findll();
  }
  @Post()
  create(@Body() dto: CreateMovieDto) {
    return this.movieService.create(dto);
  }
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.movieService.findById(id);
  }
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateMovieDto) {
    return this.movieService.update(id, dto);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.movieService.delete(id);
  }
}
