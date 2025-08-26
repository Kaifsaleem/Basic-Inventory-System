import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateStockDto {
  @ApiProperty({
    description: 'ID of the product being purchased',
    example: '60d21b4667d0d8992e610c85',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    description: 'Quantity of product being trade',
    example: 10,
  })
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({
    description: 'total price of this trade',
    example: 100,
  })
  @IsNotEmpty()
  totalPrice: number;
}
