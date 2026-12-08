import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { QuotesService } from './quotes.service.js';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { AdminQuoteDto } from './dto/admin-quote.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';

@ApiTags('Quotes')
@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  // Public: the quote form on the website
  @Post()
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a customer delivery quote (public)' })
  @ApiOkResponse({
    description: 'The quote was saved. A suggested price is added a few seconds later for the admins.',
    schema: { example: { id: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f', response: 'pending', createdAt: '2026-12-08T17:00:00.000Z' } },
  })
  createQuote(@Body() dto: CustomerQuoteDto) {
    return this.quotesService.createQuote(dto);
  }

  @Get()
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all customer quotes, newest first (admin)' })
  @ApiUnauthorizedResponse({ description: 'Not signed in' })
  getAllCustomersQuoteDetails() {
    return this.quotesService.GetAllCustomersQuoteDetails();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get a customer quote by id (admin)' })
  getOneCustomerQuoteDetail(@Param('id', ParseUUIDPipe) id: string) {
    return this.quotesService.GetOneCustomerQuoteDetail(id);
  }

  @Post(':id/response')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark a quote accepted, rejected or pending (admin). Returns the updated quote.' })
  quoteResponse(@Param('id', ParseUUIDPipe) id: string, @Body() dto: QuoteResponseDto) {
    return this.quotesService.QuoteResponse(id, dto);
  }

  @Post(':id/price')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set the price on a quote (admin). Returns the updated quote.' })
  setPrice(@Param('id', ParseUUIDPipe) id: string, @Body() dto: AdminQuoteDto) {
    return this.quotesService.SetPrice(id, dto.price);
  }
}
