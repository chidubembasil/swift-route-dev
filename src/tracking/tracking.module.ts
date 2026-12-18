import { Module } from '@nestjs/common';
import { TrackingService } from './tracking.service.js';
import { TrackingGateway } from './tracking.gateway.js';
import { AdminTrackingController } from './tracking.controller.js';
import { CourierTrackingController } from './courier/courier.controller.js';
import { CustomerTrackingController } from './customer/customer-tracking.controller.js';
import { NotificationModule } from '../notification/notification.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [NotificationModule, AuthModule],
  providers: [TrackingService, TrackingGateway],
  controllers: [
    AdminTrackingController,
    CourierTrackingController,
    CustomerTrackingController,
  ],
  exports: [TrackingService, TrackingGateway],
})
export class TrackingModule {}
