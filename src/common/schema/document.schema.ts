/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Transform } from 'class-transformer';
import Exclude from '../decorators/exclude.decorator';

export class Document {
  @Transform(({ value }) => value.toString(), { toPlainOnly: true })
  public _id: string;

  @Exclude()
  deletedAt: null | Date;

  // @Exclude()
  createdAt: Date;

  // @Exclude()
  updatedAt: Date;

  softDelete: () => Promise<this>;
}
