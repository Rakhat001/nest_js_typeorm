import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ActorsEntity } from 'actor/entity/actor.entity';
import { CreateMovieDto } from 'movie/dto/create-movie.dto';
import { MovieEntity } from 'movie/entities/entity';
import { MoviePosterEntity } from 'movie/entities/poster.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(MovieEntity) private readonly movieRepository: Repository<MovieEntity>,
    @InjectRepository(ActorsEntity) private readonly actorRepository: Repository<ActorsEntity>,
    @InjectRepository(MoviePosterEntity)
    private readonly moivePosterRepository: Repository<MoviePosterEntity>,
  ) {}

  async findll(): Promise<MovieEntity[]> {
    return await this.movieRepository.find({
      where: { isAvailable: true },
      order: {
        createdAt: 'desc',
      },
    });
  }

  async create(dto: CreateMovieDto): Promise<MovieEntity> {
    const { title, releaseYear, actorsId, imageUrl } = dto;
    const actors = await this.actorRepository.find({
      where: {
        id: In(actorsId),
      },
    });
    if (!actorsId || !actors.length) throw new NotFoundException('Актер не найден');

    let poster: MoviePosterEntity | null = null;
    if (imageUrl) {
      poster = this.moivePosterRepository.create({ imageUrl });
      await this.moivePosterRepository.save(poster);
    }

    const movie = this.movieRepository.create({
      title,
      releaseYear,
      actors,
      poster,
    });
    return this.movieRepository.save(movie);
  }

  async findById(id: string): Promise<MovieEntity> {
    const movie = await this.movieRepository.findOne({
      where: { id },
      relations: ['actors'],
    });
    if (!movie) throw new NotFoundException('no data with this id');
    return movie;
  }

  async update(id: string, dto: CreateMovieDto): Promise<boolean> {
    const movie = await this.findById(id);
    Object.assign(movie, dto);
    await this.movieRepository.save(movie);
    return true;
  }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);
    await this.movieRepository.remove(movie);
    return movie.id;
  }
}
