import { Prop, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Document } from '../../common/schema/document.schema';
import Schema from '../../common/decorators/schema.decorator';

export class address {
  @Prop({ required: true })
  street: string;
  @Prop({ required: true })
  city: string;
  @Prop({ required: true })
  state: string;
  @Prop({ required: false })
  country: string;
  @Prop({ required: false })
  zipCode: string;
}
@Schema()
export class Customer extends Document {
  @Prop({ required: true })
  name: string;
  @Prop({ required: true, unique: true })
  phone: string;
  @Prop({ type: address, required: true })
  address: address;
  @Prop({ required: false })
  gstId: string;
  @Prop({ required: false })
  adhaarId: string;
}

export type CustomerDocument = HydratedDocument<Customer>;

export const CustomerSchema = SchemaFactory.createForClass(Customer);
