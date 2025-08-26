import { Controller, Get, Query } from '@nestjs/common';
import { StockService } from './stock.service';

@Controller('reports')
export class StockReportsController {
  constructor(private readonly stockService: StockService) {}

  @Get('stock-summary')
  async getStockSummary() {
    const summary = await this.stockService.getStockSummary();
    return {
      reportType: 'Stock Summary',
      data: summary,
    };
  }

  @Get('low-stock')
  async getLowStock(@Query('threshold') threshold: number = 20) {
    const lowStock = await this.stockService.getLowStock(threshold);
    return {
      reportType: 'Low Stock Alert',
      threshold,
      data: lowStock,
    };
  }

  @Get('dead-stock')
  async getDeadStock(@Query('days') days: number = 90) {
    const deadStock = await this.stockService.getDeadStock(days);
    const lastUpdatedBefore = new Date(
      Date.now() - days * 24 * 60 * 60 * 1000,
    ).toISOString();
    return {
      reportType: 'Dead Stock',
      lastUpdatedBefore,
      data: deadStock,
    };
  }
}
