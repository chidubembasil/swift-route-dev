import { IsEnum, IsOptional, IsString, IsNumber, Min, Max, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TrackingStatus } from '@prisma/client';

// Payload for updating a shipment's tracking status (admin only).
export class UpdateTrackingStatusDto {
  @ApiPropertyOptional({
    example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f',
    description: 'Tracking id (also supplied via route param).',
  })
  @IsOptional()
  @IsString()
  trackingId?: string;

  @ApiProperty({
    example: 'in_transit',
    enum: TrackingStatus,
    description: 'New tracking status.',
  })
  @IsEnum(TrackingStatus)
  status: TrackingStatus;

  @ApiPropertyOptional({ example: 'Parcel picked up by courier' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'Warehouse A, Lagos' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: 43.65 })
  @IsOptional()
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude?: number;

  @ApiPropertyOptional({ example: -79.38 })
  @IsOptional()
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude?: number;

  @ApiPropertyOptional({
    example: false,
    description: 'Admin correction flag. Bypasses transition validation and audits the change.',
  })
  @IsOptional()
  @IsBoolean()
  isCorrection?: boolean;
}
