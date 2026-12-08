import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { UseGuards } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { QuotesService } from './quotes.service.js';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { WsAuthGuard } from '../auth/ws-auth.guard.js';
import { WS_OPTIONS } from '../common/cors.js';
import { check, wsReply } from '../common/validate.js';

class QuoteResponseWsDto extends QuoteResponseDto {
  @IsUUID()
  id: string;
}

@WebSocketGateway(WS_OPTIONS)
export class QuotesGateway {
  constructor(private readonly quotesService: QuotesService) {}

  //creates quote for customers. Ack: { ok: true, id, response, createdAt } or { ok: false, error }
  @SubscribeMessage('createQuote')
  createQuote(@MessageBody() body: unknown) {
    return wsReply(async () => this.quotesService.createQuote(await check(CustomerQuoteDto, body)));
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
    return wsReply(async () => this.quotesService.GetOneCustomerQuoteDetail(String(id)));
  }

  //set a quote's response (admin). Send { id, response }
  @UseGuards(WsAuthGuard)
  @SubscribeMessage('quoteResponse')
  quoteResponse(@MessageBody() body: unknown) {
    return wsReply(async () => {
      const dto = await check(QuoteResponseWsDto, body);
      return this.quotesService.QuoteResponse(dto.id, dto);
    });
  }
}
