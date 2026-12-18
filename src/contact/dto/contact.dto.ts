import { IsEmail, IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ContactDto{
    @ApiProperty({example: 'John Doe'})
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({example: 'john.doe@example.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    // Optional: only if they'd like a call.
    @ApiPropertyOptional({example: "1234567890"})
    @IsOptional()
    @IsString()
    @MaxLength(40)
    phone?: string;

    @ApiProperty({example: 'Swift-Route Problems'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    subject: string;

    @ApiProperty({example: 'Hello, I would like to know more about your services.'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(5000)
    message: string;
}