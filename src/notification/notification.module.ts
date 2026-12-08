import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service.js';
import { NotificationGateway } from './notification.gateway.js';

@Module({
  providers: [NotificationGateway, NotificationService],
})
export class NotificationModule {}
