import { Injectable, Logger } from '@nestjs/common';
import { Player } from './interfaces/player.interface';
import { CreatePlayerDTO } from './dtos/create-players.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class PlayersService {
  private readonly logger = new Logger(PlayersService.name);

  private players: Player[] = [];

  createAndUpdatePlayer(createPlayerDTO: CreatePlayerDTO): void {
    const { email } = createPlayerDTO;

    const findPlayer = this.players.findIndex((f) => f.email == email);

    if (findPlayer >= 0) {
      this.update(findPlayer, createPlayerDTO);
    } else {
      this.create(createPlayerDTO);
    }
  }

  getUsers(): Player[] {
    return this.players;
  }

  private create(createPlayerDTO: CreatePlayerDTO): void {
    const player: Player = {
      ...createPlayerDTO,
      _id: randomUUID().toString(),
      ranking: 'A',
      positionRanking: 1,
      urlPhotoPlayer: 'www.google.com.br/foto123.jpg',
    };

    this.logger.log(`createdPlayer: ${JSON.stringify(player)}`);
    this.players.push(player);
  }

  private update(indexPlayer: number, bodyPlayer: CreatePlayerDTO): void {
    const player = this.players[indexPlayer];
    const updatedPlayer = {
      ...player,
      ...bodyPlayer,
    };

    this.players[indexPlayer] = updatedPlayer;

    this.logger.log(`updatedPlayer: ${JSON.stringify(updatedPlayer)}`);
  }
}
