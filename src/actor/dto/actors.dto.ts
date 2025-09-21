import { IsString } from 'class-validator';

export class ActorsDto {
  @IsString()
  name: string;
}
