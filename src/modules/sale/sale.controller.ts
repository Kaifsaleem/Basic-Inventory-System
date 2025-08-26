import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import ApiGetResponse from '../../common/decorators/api-get.decorator';
import { ApiQuery, getSchemaPath } from '@nestjs/swagger';
import { Purchase } from '../purchase/purchase.schema';

@Controller('sale')
export class SaleController {
  constructor(private readonly saleService: SaleService) {}

  @Post()
  create(@Body() createSaleDto: CreateSaleDto) {
    return this.saleService.create(createSaleDto);
  }

  @Get()
  @ApiGetResponse({ schema: getSchemaPath(Purchase) })
  @ApiQuery({ name: 'productId', required: false, type: String })
  @ApiQuery({ name: 'customerId', required: false, type: String })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sort') sort?: string,
    @Query('order') order?: 'asc' | 'desc',
    @Query('productId') productId?: string,
    @Query('customerId') customerId?: string,
  ) {
    const filters: any = {
      ...(productId && { productId }),
      ...(customerId && { customerId }),
      ...(sort && { sort }),
      ...(order && { order }),
    };

    return this.saleService.findAll(filters, page, limit);
  }

  @Get(':saleId')
  findOne(@Param('saleId') saleId: string) {
    return this.saleService.findOne(saleId);
  }
}
