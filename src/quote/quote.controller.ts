import { Controller } from '@nestjs/common';
import { QuoteService } from './quote.service.js';

@Controller('quote')
export class QuoteController {
  constructor(private readonly quoteService: QuoteService) {}

}
