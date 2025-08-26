import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';

@Controller('stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  create(@Body() createStockDto: CreateStockDto) {
    return this.stockService.create(createStockDto);
  }

  @Get(':productId')
  findOne(@Param('productId') productId: string) {
    return this.stockService.findOne(productId);
  }

  @Get('all-stock')
  findAll() {
    return this.stockService.findAll();
  }
}
