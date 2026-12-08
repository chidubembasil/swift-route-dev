import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReplyDto{
    @ApiProperty({example: 'john.doe@example.com'})
    @IsEmail()
    email: string;

    @ApiProperty({example: 'Re: A delivery on the way'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    subject: string;

    @ApiProperty({example: 'Hi John,\n\nYes, still on for 3pm.\n\nSwift Route Carriers'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(10000)
    message: string;

    // The contact message this answers (the "id" from contact:new). Leave out for emails that aren't
    // answers to a message, like sending a price for a quote.
    @ApiProperty({example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f', required: false})
    @IsOptional()
    @IsUUID()
    contactId?: string;
}
