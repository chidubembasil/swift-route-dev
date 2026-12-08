import { Controller, Post, Get, Body, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { ReplyDto } from './dto/reply.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';

@ApiTags('Contact (admin)')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  @ApiOperation({ summary: 'All contact-form messages, newest first, with replies (admin)' })
  @ApiUnauthorizedResponse({ description: 'Not signed in' })
  list() {
    return this.contactService.ListMessages();
  }

  @Post('reply')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Email a customer: a reply to a message (send contactId) or a price for a quote (admin)' })
  @ApiOkResponse({ schema: { example: { id: '0f8f7b3e-6f3a-4f4e-9f0e-1a2b3c4d5e6f', sent: true } } })
  @ApiUnauthorizedResponse({ description: 'Not signed in' })
  reply(@Body() body: ReplyDto) {
    return this.contactService.ReplyMessage(body);
  }
}
