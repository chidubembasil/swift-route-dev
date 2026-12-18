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
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([
      // Applies to every route, per visitor. Tighter limits sit on sign-in and the public forms (@Throttle).
      {
        name: 'default',
        ttl: Number(process.env.THROTTLE_TTL ?? 60000),
        limit: Number(process.env.THROTTLE_LIMIT ?? 120),
      },
    ]),
    AuthModule, PrismaModule, MailModule, OtpModule, ContactModule, QuoteModule, TrackingModule, NotificationModule],
  controllers: [AppController, HealthController],
  providers: [AppService, MailService, {
    provide: APP_GUARD,
    useClass: ThrottlerGuard,
  }],
})
export class AppModule {}
