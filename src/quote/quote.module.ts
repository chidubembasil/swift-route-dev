import { Module } from '@nestjs/common';
import { QuoteService } from './quote.service.js';
import { QuoteController } from './quote.controller.js';
import { AuthModule } from '../auth/auth.module.js';
import { TrackingModule } from '../tracking/tracking.module.js';
import { NotificationModule } from '../notification/notification.module.js';
import { MailModule } from '../mail/mail.module.js';

@Module({
  imports: [AuthModule, TrackingModule, NotificationModule, MailModule],
  controllers: [QuoteController],
  providers: [QuoteService],
})
export class QuoteModule {}
