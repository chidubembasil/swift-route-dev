import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { MailService } from './mail/mail.service.js';
import { MailModule } from './mail/mail.module.js';
import { OtpModule } from './otp/otp.module.js';
import { ContactModule } from './contact/contact.module.js';
import { QuoteModule } from './quote/quote.module.js';
import { ConfigModule } from '@nestjs/config';
import { TrackingModule } from './tracking/tracking.module.js';
import { NotificationModule } from './notification/notification.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule, PrismaModule, MailModule, OtpModule, ContactModule, QuoteModule, TrackingModule, NotificationModule],
  controllers: [AppController],
  providers: [AppService, MailService],
})
export class AppModule {}
