import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ContactDto{
    @ApiProperty({example: 'John Doe'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    name: string;

    @ApiProperty({example: 'john.doe@example.com'})
    @IsEmail()
    @MaxLength(200)
    email: string;

    // Optional on the website ("if you'd like a call"); an empty string is fine
    @ApiProperty({example: "905 555 0142", required: false})
    @IsOptional()
    @IsString()
    @MaxLength(40)
    phone?: string;

    @ApiProperty({example: 'A delivery on the way'})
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
