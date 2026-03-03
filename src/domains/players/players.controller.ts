import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreatePlayerDTO } from './dtos/create-players.dto';
import { PlayersService } from './players.service';
import { Player } from './interfaces/player.interface';
import { PlayerParamsPipe } from './pipes/player.pipe';

@Controller('api/v1/players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post()
  @UsePipes(ValidationPipe)
  async createUser(@Body() dataPlayer: CreatePlayerDTO): Promise<void> {
    await this.playersService.createPlayer(dataPlayer);
  }

  @Put('/:id')
  async updateUser(
    @Body() dataPlayer: CreatePlayerDTO,
    @Param('id', PlayerParamsPipe) id: string,
  ): Promise<void> {
    await this.playersService.updatePlayer(id, dataPlayer);
  }

  @Get()
  async getPlayers(@Query('email') email: string): Promise<Player[] | Player> {
    if (email) {
      return await this.playersService.getPlayerByEmail(email);
    } else {
      return await this.playersService.getUsers();
    }
  }

  @Get('/:id')
  async getPlayer(
    @Param('id', PlayerParamsPipe) id: string,
  ): Promise<Player[] | Player> {
    if (id) {
      return await this.playersService.getPlayerByEmail(id);
    } else {
      return await this.playersService.getUsers();
    }
  }

  @Delete('/:id')
  async deletePlayers(
    @Param('id', PlayerParamsPipe) id: string,
  ): Promise<void> {
    await this.playersService.deletePlayer(id);
  }
}
