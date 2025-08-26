import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    description: 'Name of the product',
    example: 'Cooler Master',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Tank size of the cooler',
    example: '15.5',
  })
  @IsNotEmpty()
  tankSize: string;

  @ApiProperty({
    description: 'Motor type of the cooler',
    example: 'Blower',
  })
  @IsOptional()
  @IsString()
  motorType?: string;

  @ApiProperty({
    description: 'Color of the cooler',
    example: 'White',
  })
  @IsString()
  color: string;

  @ApiProperty({
    description: 'Code of the cooler',
    example: 'C123',
  })
  @IsOptional()
  @IsString()
  code?: string;
}
