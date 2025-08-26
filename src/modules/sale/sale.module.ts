import { Module } from '@nestjs/common';
import { SaleService } from './sale.service';
import { SaleController } from './sale.controller';
import { Sale, SaleSchema } from './sale.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { StockModule } from '../stock/stock.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Sale.name, schema: SaleSchema }]),

    StockModule,
  ],
  controllers: [SaleController],
  providers: [SaleService],
})
export class SaleModule {}
