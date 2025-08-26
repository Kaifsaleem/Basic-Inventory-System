import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { Stock } from './stock.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class StockService {
  constructor(@InjectModel(Stock.name) private stockModel: Model<Stock>) {}

  async create(createStockDto: CreateStockDto): Promise<Stock> {
    const newStock = new this.stockModel({
      ...createStockDto,
      totalPurchased: createStockDto.quantity,
      totalPurchasedAmount: createStockDto.totalPrice,
      availableStock: createStockDto.quantity,
    });
    const savedStock = await newStock.save();
    return savedStock.toObject();
  }

  async findOne(productId: string) {
    const productStock = await this.stockModel
      .findOne({ productId })
      .populate('productId');
    if (!productStock) {
      throw new NotFoundException('Stock for this product not exist');
    }
    return productStock.toObject();
  }

  async getStockSummary() {
    const stocks = await this.stockModel.find().populate('productId').lean();

    return stocks.map((stock) => ({
      productId: stock.productId._id,
      productName: stock.productId['name'],
      availableStock: stock.availableStock,
    }));
  }

  async getLowStock(threshold: number) {
    const stocks = await this.stockModel
      .find({ availableStock: { $lt: threshold } })
      .populate('productId', 'name')
      .lean();

    return stocks.map((stock) => ({
      productId: stock.productId._id.toString(),
      productName: stock.productId['name'],
      availableStock: stock.availableStock,
    }));
  }

  async getDeadStock(days: number) {
    const dateThreshold = new Date();
    dateThreshold.setDate(dateThreshold.getDate() - days);

    const stocks = await this.stockModel
      .find({
        updatedAt: { $lt: dateThreshold },
      })
      .populate('productId', 'name')
      .lean();

    return stocks.map((stock) => ({
      productId: stock.productId._id.toString(),
      productName: stock.productId['name'],
      availableStock: stock.availableStock,
      lastUpdated: stock.updatedAt,
    }));
  }

  async findAll() {
    const allStock = await this.stockModel.find();
    return allStock.map((stock) => stock.toObject());
  }

  remove(id: string) {
    return `This action yet to implement {${id}}`;
  }

  async updateStockOnPurchase(dto: CreateStockDto) {
    const { productId } = dto;

    const existStock = await this.stockModel.findOne({ productId });
    if (!existStock) {
      const stock = await this.create(dto);
      return stock;
    }
    existStock.totalPurchased = existStock.totalPurchased + dto.quantity;
    existStock.totalPurchasedAmount =
      existStock.totalPurchasedAmount + dto.totalPrice;

    const updateStock = await existStock.save();
    return updateStock;
  }

  async updateStockOnSale(dto: CreateStockDto) {
    const { productId } = dto;

    const existStock = await this.stockModel.findOne({ productId });
    if (!existStock) {
      throw new NotFoundException('Stock for this product not exist');
    }
    if (existStock.availableStock < dto.quantity) {
      throw new NotFoundException('Insufficient stock available');
    }
    existStock.totalSold = existStock.totalSold + dto.quantity;
    existStock.totalSoldAmount = existStock.totalSoldAmount + dto.totalPrice;
    existStock.availableStock = existStock.availableStock - dto.quantity;

    const updateStock = await existStock.save();
    return updateStock;
  }
}
