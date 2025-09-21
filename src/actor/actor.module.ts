import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActorsEntity } from 'actor/entity/actor.entity';
import { ActorController } from './actor.controller';
import { ActorService } from './actor.service';

@Module({
  controllers: [ActorController],
  providers: [ActorService],
  imports: [TypeOrmModule.forFeature([ActorsEntity])],
})
export class ActorModule {}
