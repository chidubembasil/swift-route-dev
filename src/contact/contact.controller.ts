import { Controller, Post, Get, Body, HttpCode, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ReplyDto } from './dto/reply.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ContactDto } from './dto/contact.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';



@ApiTags('Contact Form')
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @Post('contact')
  @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: "Customer's Contact form" })
    @ApiOkResponse({
      description: 'Contact form',
      schema: {
        example: {
          name: "basil",
          email: "basil@gmail.com",
          phoneNumber: "12345678909",
          subject: "Swift Price",
          message:"The price is moderate"
        },
      },
    })
    @ApiUnauthorizedResponse({ description: 'Invalid credentials' })
  async contact(@Body() body: ContactDto){
    return this.contactService.contactDetails(body)
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  @ApiOperation({ summary: 'Admin: all contact messages, newest first' })
  list(){
    return this.contactService.list()
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post('reply')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin: email a customer (a reply or a price)' })
  reply(@Body() body: ReplyDto, @Req() req: { user?: { email?: string } }){
    return this.contactService.reply(body, req.user)
  }
}
