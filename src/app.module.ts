import { Module } from '@nestjs/common';
import { PlayersModule } from './domains/players/players.module';
import { MongooseModule } from '@nestjs/mongoose';
import 'dotenv/config';
import { configMongoDb } from './config/db';
import { CategoriesController } from './domains/categories/categories.controller';
import { CategoriesModule } from './domains/categories/categories.module';

@Module({
  imports: [
    PlayersModule,
    MongooseModule.forRoot(process.env.MONGO_URI_DEV || '', configMongoDb),
    CategoriesModule,
  ],
  controllers: [CategoriesController],
  providers: [],
})
export class AppModule { }
