import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { NotificationService } from './notification.service.js';
import { NotificationQueryDto } from './dto/create-notification.dto.js';
import { MarkNotificationReadDto } from './dto/create-notification.dto.js';

@ApiTags('Admin - Notifications')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('admin/notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve administrator notifications with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'isRead', required: false, type: Boolean, example: false })
  @ApiQuery({ name: 'type', required: false, enum: ['NEW_QUOTE','QUOTE_ACCEPTED','QUOTE_REJECTED','NEW_BOOKING','NEW_SHIPMENT','SHIPMENT_STATUS_UPDATED','SHIPMENT_DELIVERED'] })
  @ApiResponse({ status: 200, description: 'Paginated notifications' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  list(@Req() req: Request & { user?: { id: string; email: string } }, @Query() query: NotificationQueryDto) {
    return this.notificationService.getNotifications(req.user?.id ?? '', query);
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Retrieve unread notification count' })
  @ApiResponse({ status: 200, description: 'Unread count' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  unreadCount(@Req() req: Request & { user?: { id: string; email: string } }) {
    return this.notificationService.getUnreadCount(req.user?.id ?? '');
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark a notification as read' })
  @ApiParam({ name: 'id', description: 'Notification id' })
  @ApiBody({ type: MarkNotificationReadDto })
  @ApiResponse({ status: 200, description: 'Notification marked as read' })
  @ApiResponse({ status: 403, description: 'Not authorized to access this notification' })
  @ApiResponse({ status: 404, description: 'Notification not found' })
  markAsRead(
    @Param('id') id: string,
    @Req() req: Request & { user?: { id: string; email: string } },
  ) {
    return this.notificationService.markAsRead(req.user?.id ?? '', id);
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Mark all administrator notifications as read' })
  @ApiResponse({ status: 200, description: 'All notifications marked as read' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  markAllRead(@Req() req: Request & { user?: { id: string; email: string } }) {
    return this.notificationService.markAllRead(req.user?.id ?? '');
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a notification if permitted' })
  @ApiParam({ name: 'id', description: 'Notification id' })
  @ApiResponse({ status: 200, description: 'Notification deleted' })
  @ApiResponse({ status: 403, description: 'Not authorized to delete this notification' })
  @ApiResponse({ status: 404, description: 'Notification not found' })
  delete(
    @Param('id') id: string,
    @Req() req: Request & { user?: { id: string; email: string } },
  ) {
    return this.notificationService.deleteNotification(req.user?.id ?? '', id);
  }
}
