/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateSaleDto } from './dto/create-sale.dto';
import { Sale } from './sale.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { StockService } from '../stock/stock.service';

@Injectable()
export class SaleService {
  constructor(
    @InjectModel(Sale.name)
    private saleModel: Model<Sale>,
    private readonly stockService: StockService,
  ) {}
  async create(data: CreateSaleDto) {
    const sale = new this.saleModel({
      ...data,
      totalPrice: data.unitPrice * data.quantity,
      date: new Date(),
    });

    // Update stock after sale
    const stock = await this.stockService.updateStockOnSale({
      productId: sale.productId.toString(),
      quantity: sale.quantity,
      totalPrice: sale.totalPrice,
    });
    if (!stock) {
      throw new BadRequestException('Failed to update stock for sale');
    }
    const savedSale = await sale.save();

    return savedSale.toObject();
  }

  async findAll(filters: any, page: number = 1, limit: number = 10) {
    const {
      sort = 'createdAt',
      order = 'desc',
      productId,
      customerId,
    } = filters;
    const options: any = {};
    if (productId) {
      options.productId = productId;
    }
    if (customerId) {
      options.customerId = customerId;
    }

    const skip = (page - 1) * limit;

    const [sales, totalCount] = await Promise.all([
      this.saleModel
        .find(options)
        .sort({ [sort]: order === 'asc' ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .populate(['productId', 'customerId']),
      this.saleModel.countDocuments(options),
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return {
      data: sales.map((sale) => sale.toObject()),
      count: sales.length,
      totalCount,
      page,
      totalPages,
    };
  }

  async findOne(saleId: string) {
    const sale = await this.saleModel
      .findById(saleId)
      .populate(['productId', 'customerId']);
    if (!sale) {
      throw new NotFoundException('Sale not found');
    }
    return sale.toObject();
  }
}
