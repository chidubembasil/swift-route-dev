import { IsEnum, IsNotEmpty } from 'class-validator';
import { QuoteResponse } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

//Quote Dto for accepting or rejecting a quote
export class QuoteResponseDto {
    //Quote Response
    @ApiProperty({ example: 'accepted', enum: QuoteResponse })
    @IsEnum(QuoteResponse)
    @IsNotEmpty()
    response: QuoteResponse;
}