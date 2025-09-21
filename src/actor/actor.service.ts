import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ActorsDto } from 'actor/dto/actors.dto';
import { ActorsEntity } from 'actor/entity/actor.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ActorService {
  constructor(
    @InjectRepository(ActorsEntity) private readonly actorRepository: Repository<ActorsEntity>,
  ) {}

  async create(dto: ActorsDto): Promise<ActorsEntity> {
    const { name } = dto;
    const actor = this.actorRepository.create({ name });
    return await this.actorRepository.save(actor);
  }
}
