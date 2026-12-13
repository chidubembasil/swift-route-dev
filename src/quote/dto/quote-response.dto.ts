import { IsEnum, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';
import { QuoteResponse } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

//Quote Dto for accepting or rejecting a quote
export class QuoteResponseDto {
    //Quote Response
    @ApiProperty({ example: 'accepted', enum: QuoteResponse })
    @IsEnum(QuoteResponse)
    @IsNotEmpty()
    response: QuoteResponse;

    // Customers (no admin token) must send the email they used on the quote.
    @ApiPropertyOptional({ example: 'john.doe@example.com', description: 'Required without an admin token: the email on the quote.' })
    @IsOptional()
    @IsEmail()
    email?: string;
}
