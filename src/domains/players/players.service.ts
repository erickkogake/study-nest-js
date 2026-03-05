import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Player } from './interfaces/player.interface';
import { CreatePlayerDTO } from './dtos/create-players.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UpdatePlayerDTO } from './dtos/update-players.dto';

@Injectable()
export class PlayersService {
  private readonly logger = new Logger(PlayersService.name);

  constructor(
    @InjectModel('Player') private readonly playerModel: Model<Player>,
  ) { }

  async createPlayer(createPlayerDTO: CreatePlayerDTO): Promise<Player> {
    const { email } = createPlayerDTO;

    const findPlayer = await this.playerModel.findOne({ email }).lean();

    if (findPlayer) {
      throw new BadRequestException('Email já existe na base de dados');
    }

    return await this.create(createPlayerDTO);
  }

  async updatePlayer(
    id: string,
    updatePlayerDTO: UpdatePlayerDTO,
  ): Promise<void> {
    await this.update(id, updatePlayerDTO);
  }

  async getUsers(): Promise<Player[]> {
    const allPlayers = await this.playerModel.find({}).lean();
    return allPlayers;
  }

  async getPlayerByEmail(id: string): Promise<Player> {
    const player = await this.playerModel.findById(id);

    if (!player) throw new NotFoundException(`Player not found from id`);

    return player;
  }

  async deletePlayer(email: string): Promise<void> {
    await this.playerModel.deleteOne({ email });
    return;
  }

  private async create(createPlayerDTO: CreatePlayerDTO): Promise<Player> {
    const player = await this.playerModel.create({
      ...createPlayerDTO,
      ranking: 'A',
      positionRanking: 1,
      urlPhotoPlayer: 'www.google.com.br/foto123.jpg',
    });

    return await player.save();
  }

  private async update(
    id: string,
    bodyPlayer: UpdatePlayerDTO,
  ): Promise<Player> {
    const updatedPlayer = await this.playerModel.findByIdAndUpdate(id,
      { $set: bodyPlayer },
      { returnDocument: 'after' },
    );

    if (!updatedPlayer) {
      throw new NotFoundException('Player não encontrado para atualizar');
    }

    this.logger.log(`updatedPlayer: ${JSON.stringify(updatedPlayer)}`);
    return updatedPlayer;
  }
}
