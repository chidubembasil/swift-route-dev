import { Module } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import { ContactController } from './contact.controller.js';
import { MailService } from '../mail/mail.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { TrackingModule } from '../tracking/tracking.module.js';

@Module({
  imports: [AuthModule, TrackingModule],
  controllers: [ContactController],
  providers: [ContactService, MailService],
})
export class ContactModule {}
