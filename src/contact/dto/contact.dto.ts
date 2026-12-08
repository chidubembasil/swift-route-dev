import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ContactDto{
    @ApiProperty({example: 'John Doe'})
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({example: 'john.doe@example.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({example: "1234567890"})
    @IsString()
    @IsNotEmpty()
    phone: string;

    @ApiProperty({example: 'Swift-Route Problems'})
    @IsString()
    @IsNotEmpty()
    subject: string;

    @ApiProperty({example: 'Hello, I would like to know more about your services.'})
    @IsString()
    @IsNotEmpty()
    message: string;
}