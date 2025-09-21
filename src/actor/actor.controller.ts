import { Body, Controller, Post } from '@nestjs/common';
import { ActorsDto } from 'actor/dto/actors.dto';
import { ActorService } from './actor.service';

@Controller('actor')
export class ActorController {
  constructor(private readonly actorService: ActorService) {}
  @Post()
  create(@Body() dto: ActorsDto) {
    return this.actorService.create(dto);
  }
}
