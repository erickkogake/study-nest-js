import { Module } from '@nestjs/common';
import { PlayersModule } from './domains/players/players.module';
import { MongooseModule } from '@nestjs/mongoose';
import 'dotenv/config';
import { configMongoDb } from './config/db';

@Module({
  imports: [
    PlayersModule,
    MongooseModule.forRoot(process.env.MONGO_URI_DEV || '', configMongoDb),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
