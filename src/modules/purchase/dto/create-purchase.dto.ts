import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreatePurchaseDto {
  @ApiProperty({
    description: 'ID of the product being purchased',
    example: '60d21b4667d0d8992e610c85',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    description: 'ID of the manufacturer',
    example: '60d21b4667d0d8992e610c86',
  })
  @IsString()
  @IsNotEmpty()
  manufacturerId: string;

  @ApiProperty({
    description: 'Quantity of coolers being purchased',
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
