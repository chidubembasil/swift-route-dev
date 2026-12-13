import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// The desk answers a message or emails a price.
export class ReplyDto {
    @ApiProperty({ example: 'john.doe@example.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Your Swift Route Carriers price' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    subject: string;

    @ApiProperty({ example: 'Hi John, the run is $148.75 all-in.' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(5000)
    message: string;

    // Set when answering a contact message, so the reply is saved with it.
    @ApiPropertyOptional({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
    @IsOptional()
    @IsUUID()
    contactId?: string;
}
