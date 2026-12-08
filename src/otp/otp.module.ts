import { Module } from '@nestjs/common';
import { OtpService } from './otp.service.js';
import { OtpController } from './otp.controller.js';
import { MailService } from '../mail/mail.service.js';

@Module({
  controllers: [OtpController],
  providers: [OtpService, MailService],
})
export class OtpModule {}
