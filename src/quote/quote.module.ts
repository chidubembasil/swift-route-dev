import { Module } from '@nestjs/common';
import { QuoteService } from './quote.service.js';
import { QuoteController } from './quote.controller.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [QuoteController],
  providers: [QuoteService],
})
export class QuoteModule {}
