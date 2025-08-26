import { Prop, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Document } from '../../common/schema/document.schema';
import Schema from '../../common/decorators/schema.decorator';

@Schema()
export class Stock extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  productId: Types.ObjectId;

  @Prop({ required: true })
  totalPurchased: number;

  @Prop({ required: false, default: 0 })
  totalSold: number;

  @Prop({ required: true })
  totalPurchasedAmount: number;

  @Prop({ required: false, default: 0 })
  totalSoldAmount: number;

  @Prop({ required: true })
  availableStock: number;
}

export type StockDocument = HydratedDocument<Stock>;
export const StockSchema = SchemaFactory.createForClass(Stock);
