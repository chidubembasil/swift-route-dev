import { IsNotEmpty, IsDecimal } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

//Quote Dto for customers
export class AdminQuoteDto{

    //Price
    @ApiProperty({example: "$150.00"})
    @IsDecimal()
    @IsNotEmpty()
    price: string;

}