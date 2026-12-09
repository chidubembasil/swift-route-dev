import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Internal DTO used when creating a tracking record on booking confirmation.
export class CreateTrackingDto {
  @ApiProperty({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
  @IsString()
  @IsNotEmpty()
  quoteId: string;
}
