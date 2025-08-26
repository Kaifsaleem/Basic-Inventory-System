import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { ApiTags, ApiQuery } from '@nestjs/swagger';
import ApiGetResponse from '../../common/decorators/api-get.decorator';
import { getSchemaPath } from '@nestjs/swagger';
import { Purchase } from './purchase.schema';

@ApiTags('Purchases')
@Controller('purchase')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Post()
  create(@Body() createPurchaseDto: CreatePurchaseDto) {
    return this.purchaseService.create(createPurchaseDto);
  }

  @Get()
  @ApiGetResponse({ schema: getSchemaPath(Purchase) })
  @ApiQuery({ name: 'productId', required: false, type: String })
  @ApiQuery({ name: 'manufacturerId', required: false, type: String })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sort') sort?: string,
    @Query('order') order?: 'asc' | 'desc',
    @Query('productId') productId?: string,
    @Query('manufacturerId') manufacturerId?: string,
  ) {
    const filters: any = {
      ...(productId && { productId }),
      ...(manufacturerId && { manufacturerId }),
      ...(sort && { sort }),
      ...(order && { order }),
    };

    return this.purchaseService.findAll(filters, page, limit);
  }

  @Get(':purchaseId')
  findOne(@Param('purchaseId') purchaseId: string) {
    return this.purchaseService.findOne(purchaseId);
  }
}
