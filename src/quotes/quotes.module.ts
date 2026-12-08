import { Module } from '@nestjs/common';
import { QuotesService } from './quotes.service.js';
import { QuotesGateway } from './quotes.gateway.js';
import { QuotesController } from './quotes.controller.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [QuotesController],
  providers: [QuotesGateway, QuotesService],
})
export class QuotesModule {}
