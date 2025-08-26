import { Prop, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Document } from '../../common/schema/document.schema';
import Schema from '../../common/decorators/schema.decorator';

@Schema()
export class Product extends Document {
  @Prop({ required: true })
  name: string;
  @Prop({ required: true })
  tankSize: string;
  @Prop({ required: false })
  motorType: string;
  @Prop({ required: true })
  color: string;
  @Prop({ required: true, unique: true })
  code: string;
}

export type ProductDocument = HydratedDocument<Product>;

export const ProductSchema = SchemaFactory.createForClass(Product);
