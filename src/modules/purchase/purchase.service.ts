/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Purchase } from './purchase.schema';
import { StockService } from '../stock/stock.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';

@Injectable()
export class PurchaseService {
  constructor(
    @InjectModel(Purchase.name)
    private purchaseModel: Model<Purchase>,
    private readonly stockService: StockService,
  ) {}

  async create(data: CreatePurchaseDto) {
    const purchase = new this.purchaseModel({
      ...data,
      totalPrice: data.unitPrice * data.quantity,
      date: new Date(),
    });

    const savedPurchase = (await purchase.save()).toObject();
    // Update stock after purchase
    const stock = await this.stockService.updateStockOnPurchase({
      productId: savedPurchase.productId.toString(),
      quantity: savedPurchase.quantity,
      totalPrice: savedPurchase.totalPrice,
    });
    if (!stock) {
      throw new BadRequestException('Failed to update stock after purchase');
    }
    return {
      success: true,
      data: {
        ...savedPurchase,
        stock,
      },
    };
  }

  async findAll(filters: any, page: number = 1, limit: number = 10) {
    const {
      sort = 'createdAt',
      order = 'desc',
      productId,
      manufacturerId,
    } = filters;

    const options: any = {};
    if (productId) {
      options.productId = productId;
    }
    if (manufacturerId) {
      options.manufacturerId = manufacturerId;
    }
    const skip = (page - 1) * limit;

    const [purchases, totalCount] = await Promise.all([
      this.purchaseModel
        .find(options)
        .sort({ [sort]: order === 'asc' ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .populate(['productId', 'manufacturerId']),
      this.purchaseModel.countDocuments(options),
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return {
      data: purchases.map((purchase) => purchase.toObject()),
      count: purchases.length,
      totalCount,
      page,
      totalPages,
    };
  }

  async findOne(purchaseId: string) {
    const purchase = await this.purchaseModel
      .findById(purchaseId)
      .populate(['productId', 'manufacturerId']);
    if (!purchase) {
      throw new NotFoundException('Purchase not found');
    }
    return purchase.toObject();
  }
}
