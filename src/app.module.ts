import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ManufacturerModule } from './modules/manufacturer/manufacturer.module';
import { ConfigProvider } from './global/providers/config.provider';
import { CustomerModule } from './modules/customer/customer.module';
import MongooseConnProvider from './global/providers/mongoose-conn.provider';
import EventEmitterProvider from './global/providers/event-emiter.provider';
import { PurchaseModule } from './modules/purchase/purchase.module';
import { SaleModule } from './modules/sale/sale.module';
import { ProductModule } from './modules/product/product.module';
import { StockModule } from './modules/stock/stock.module';

@Module({
  imports: [
    ConfigProvider,
    MongooseConnProvider,
    EventEmitterProvider,
    ManufacturerModule,
    CustomerModule,
    PurchaseModule,
    SaleModule,
    ProductModule,
    StockModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
