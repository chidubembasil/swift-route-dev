import { IsString, IsNotEmpty, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NotificationType } from '@prisma/client';

// Internal DTO used by services to create an administrator notification.
export class CreateNotificationDto {
  @ApiProperty({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  adminId: string;

  @ApiProperty({ example: 'New Quote Request' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'A customer has submitted a new delivery quote request.' })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiProperty({ example: 'NEW_QUOTE', enum: NotificationType })
  @IsEnum(NotificationType)
  type: NotificationType;

  @ApiPropertyOptional({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
  @IsOptional()
  @IsString()
  @IsUUID()
  relatedEntityId?: string;

  @ApiPropertyOptional({ example: 'quote' })
  @IsOptional()
  @IsString()
  relatedEntityType?: string;
}

// Payload for marking a notification as read (admin id supplied by the guard).
export class MarkNotificationReadDto {
  @ApiPropertyOptional({ example: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f' })
  @IsOptional()
  @IsString()
  @IsUUID()
  notificationId?: string;
}

// Query parameters for listing administrator notifications.
export class NotificationQueryDto {
  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @IsString()
  page?: string;

  @ApiPropertyOptional({ example: 20, default: 20 })
  @IsOptional()
  @IsString()
  limit?: string;

  @ApiPropertyOptional({ example: 'false' })
  @IsOptional()
  @IsString()
  isRead?: string;

  @ApiPropertyOptional({ enum: NotificationType, example: 'NEW_QUOTE' })
  @IsOptional()
  @IsEnum(NotificationType)
  type?: NotificationType;
}
