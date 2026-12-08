import { Controller, Post, Body, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
// import { ReplyDto } from './dto/reply.dto.js';
import { ContactDto } from './dto/contact.dto.js';
// import { AuthGuard } from '../auth/auth.guard.js';



@ApiTags('Contact Form')
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  // @UseGuards(AuthGuard)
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
    await this.contactService.contactDetails(body)
  }
}
