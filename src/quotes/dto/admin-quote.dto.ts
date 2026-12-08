import { IsNotEmpty, Matches } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

//Price an admin sets on a quote, in dollars
export class AdminQuoteDto{
    @ApiProperty({example: "150.00"})
    @IsNotEmpty()
    @Matches(/^\d{1,10}(\.\d{1,2})?$/, { message: 'price must be a number like 150 or 150.00' })
    price: string;
}
