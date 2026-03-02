import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePlayerDTO } from './dtos/create-players.dto';
import { PlayersService } from './players.service';
import { Player } from './interfaces/player.interface';

@Controller('api/v1/players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post()
  createUser(@Body() dataPlayer: CreatePlayerDTO) {
    this.playersService.createAndUpdatePlayer(dataPlayer);
  }

  @Get()
  getUsers(): Player[] {
    return this.playersService.getUsers();
  }
}
