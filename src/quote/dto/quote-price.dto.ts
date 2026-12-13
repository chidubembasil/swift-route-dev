import { IsNumber, IsPositive, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

// The desk sets or changes a quote's price.
export class QuotePriceDto {
    @ApiProperty({ example: 148.75 })
    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsPositive()
    @Max(100000)
    price: number;
}
