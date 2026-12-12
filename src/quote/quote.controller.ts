import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { QuoteService } from './quote.service.js';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { ApiOkResponse, ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';

@ApiTags('Quotes')
@Controller('quotes')
export class QuoteController {
  constructor(private readonly quotesService: QuoteService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a customer delivery quote' })
  @ApiOkResponse({
    description: 'The quote was created successfully',
    schema: {
      example: {
        customerName: 'John Doe',
        customerEmail: 'john.doe@example.com',
        phoneNumber: '1234567890',
        whereFrom: 'mississauga',
        whereTo: 'toronto',
        whatItIs: ['Box', 'Furniture'],
        when: '2026-12-10',
        price: '115.00',
        response: 'pending',
      },
    },
  })
  async createQuote(@Body() dto: CustomerQuoteDto) {
    return this.quotesService.createQuote(dto);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  @ApiOperation({ summary: 'Get all customer quotes' })
  getAllCustomersQuoteDetails() {
    return this.quotesService.GetAllCustomersQuoteDetails();
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  @ApiOperation({ summary: 'Get a customer quote by id' })
  getOneCustomerQuoteDetail(@Param('id') id: string) {
    return this.quotesService.GetOneCustomerQuoteDetail(id);
  }

  // @ApiBearerAuth()
  // @UseGuards(AuthGuard)
  @Get(':id/price')
  @ApiOperation({ summary: 'Calculate and save the price of a customer quote' })
  @ApiOkResponse({
    description: 'The price was calculated and saved successfully',
    schema: { example: { price: '148.75' } },
  })
  getPrice(@Param('id') id: string) {
    return this.quotesService.Price(id);
  }

  @Post(':id/response')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Accept or reject a customer quote' })
  @ApiOkResponse({
    description: 'The quote response was updated successfully',
    schema: {
      example: {
        id: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f',
        response: 'accepted',
      },
    },
  })
  async quoteResponse(@Param('id') id: string, @Body() dto: QuoteResponseDto) {
    return this.quotesService.QuoteResponse(id, dto);
  }
}