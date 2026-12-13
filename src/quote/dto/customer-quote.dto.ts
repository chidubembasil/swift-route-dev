import { IsString, IsNotEmpty, IsEmail, IsArray, IsOptional, MaxLength, ArrayMaxSize } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

//Quote Dto for customers
export class CustomerQuoteDto {
    //Quote Name
    @ApiProperty({ example: 'John Doe' })
    @IsString()
    @IsNotEmpty()
    name: string;

    //Quote Email
    @ApiProperty({ example: 'john.doe@example.com' })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    //Quote Phone Number
    @ApiProperty({ example: '1234567890' })
    @IsString()
    @IsNotEmpty()
    phone: string;

    //From?
    @ApiProperty({ example: 'mississauga' })
    @IsString()
    @IsNotEmpty()
    from: string;

    //To?
    @ApiProperty({ example: 'toronto' })
    @IsString()
    @IsNotEmpty()
    to: string;

    //What is it?
    @ApiProperty({ example: ['Box', 'Furniture'] })
    @IsArray()
    @IsNotEmpty()
    @ArrayMaxSize(20)
    @IsString({ each: true })
    content: string[];

    //When?
    @ApiProperty({ example: 'today' })
    @IsString()
    @IsNotEmpty()
    when: string;

    //Anything else: rush, access, notes
    @ApiPropertyOptional({ example: 'Rush, under 4 hours. Loading dock at the back.' })
    @IsOptional()
    @IsString()
    @MaxLength(1000)
    notes?: string;
}