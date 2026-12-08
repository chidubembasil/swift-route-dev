import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { QuotesService } from './quotes.service.js';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { UseGuards } from '@nestjs/common';
import { WsAuthGuard } from '../auth/ws-auth.guard.js';

@WebSocketGateway({
  cors: {
    origin: 'https://swift-van-ventures.lovable.app',
  },
})
export class QuotesGateway {
  constructor(private readonly quotesService: QuotesService) {}


  //creates quote for customers
  @SubscribeMessage('createQuote')
  createQuote(@MessageBody() dto: CustomerQuoteDto) {
    return this.quotesService.createQuote(dto);
  }

  //gets all quotes (admin)
  @UseGuards(WsAuthGuard)
  @SubscribeMessage('findAllQuotes')
  findAll() {
    return this.quotesService.GetAllCustomersQuoteDetails();
  }

  //gets one quote (admin)
  @UseGuards(WsAuthGuard)
  @SubscribeMessage('findOneQuote')
  findOne(@MessageBody() id: string) {
    return this.quotesService.GetOneCustomerQuoteDetail(id);
  }

  //Accept deals from quotes price (customer)
  @SubscribeMessage('quoteResponse')
  async quoteResponse(@MessageBody() id: string, @MessageBody() dto: QuoteResponseDto ) {
    return this.quotesService.QuoteResponse(id, dto);
  }
}
