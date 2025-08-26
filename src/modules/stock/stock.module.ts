import { Module } from '@nestjs/common';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockReportsController } from './stock-reports.controller';
import { Stock, StockSchema } from './stock.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Stock.name, schema: StockSchema }]),
  ],
  controllers: [StockController, StockReportsController],
  providers: [StockService],
  exports: [StockService],
})
export class StockModule {}
