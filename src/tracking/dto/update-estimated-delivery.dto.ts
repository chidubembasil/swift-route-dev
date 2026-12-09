import { IsNotEmpty, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Payload for updating a shipment's estimated delivery date (admin only).
export class UpdateEstimatedDeliveryDto {
  @ApiProperty({ example: '2026-12-15T10:00:00Z' })
  @IsNotEmpty()
  @IsDateString()
  estimatedDelivery: string;
}
