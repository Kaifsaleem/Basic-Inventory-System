import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateSaleDto {
  @ApiProperty({
    description: 'ID of the product being purchased',
    example: '60d21b4667d0d8992e610c85',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    description: 'ID of the customer',
    example: '60d21b4667d0d8992e610c86',
  })
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @ApiProperty({
    description: 'Quantity of coolers being sold',
    example: 10,
  })
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({
    description: 'Unit price of the cooler',
    example: 100,
  })
  @IsNotEmpty()
  unitPrice: number;
}
