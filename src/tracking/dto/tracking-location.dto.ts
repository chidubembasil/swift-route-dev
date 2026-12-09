import { IsNotEmpty, IsString, IsNumber, Min, Max, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// Payload submitted by a courier when reporting GPS location updates.
export class TrackingLocationDto {
  @ApiProperty({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
  @IsNotEmpty()
  @IsString()
  trackingId: string;

  @ApiProperty({ example: 43.6532 })
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @ApiProperty({ example: -79.3832 })
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;

  @ApiPropertyOptional({ example: 5.0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  accuracyMeters?: number;

  @ApiPropertyOptional({ example: 42.5 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  speedKph?: number;

  @ApiPropertyOptional({ example: 180 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(360)
  heading?: number;

  @ApiPropertyOptional({ example: '2026-12-10T14:30:00Z' })
  @IsOptional()
  @IsDateString()
  recordedAt?: string;
}
