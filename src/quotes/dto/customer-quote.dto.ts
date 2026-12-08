import { ArrayMaxSize, ArrayNotEmpty, IsArray, IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

//Quote Dto for customers
export class CustomerQuoteDto {
    @ApiProperty({ example: 'John Doe' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    name: string;

    @ApiProperty({ example: 'john.doe@example.com' })
    @IsEmail()
    @MaxLength(200)
    email: string;

    @ApiProperty({ example: '905 555 0142' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(40)
    phone: string;

    //Full pick-up address
    @ApiProperty({ example: '2150 Dunwin Dr, Mississauga, ON' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(300)
    from: string;

    //Full drop-off address
    @ApiProperty({ example: '100 Queen St, Ottawa, ON' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(300)
    to: string;

    //What is it? The loads, then optional "Details: ...", "Rush, under 4 hours", "Notes: ..."
    @ApiProperty({ example: ['Boxes', 'A pallet', 'Details: 3 pallets of tile'] })
    @IsArray()
    @ArrayNotEmpty()
    @ArrayMaxSize(30)
    @IsString({ each: true })
    @MaxLength(1000, { each: true })
    content: string[];

    //When? "YYYY-MM-DD" from the website, or a word like "today"
    @ApiProperty({ example: '2026-12-10' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(40)
    when: string;
}
