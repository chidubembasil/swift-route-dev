import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReplyDto{
    @ApiProperty({example: 'john.doe@example.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({example: 'Swift-Route Solution'})
    @IsString()
    @IsNotEmpty()
    subject: string;

    @ApiProperty({example: 'Hello, I would like to know more about your services.'})
    @IsString()
    @IsNotEmpty()
    message: string;
}