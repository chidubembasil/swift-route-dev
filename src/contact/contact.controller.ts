import { Controller, Post, Body, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ReplyDto } from './dto/reply.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';



@ApiTags('Reply Form')
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @UseGuards(AuthGuard)
  @Post('reply')
  @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Reply form for the admin' })
    @ApiOkResponse({
      description: 'Reply form',
      schema: {
        example: {
          email: "basil@gmail.com",
          subject: "Swift Price",
          message:"The price is moderate"
        },
      },
    })
    @ApiUnauthorizedResponse({ description: 'Invalid credentials' })
  async contact(@Body() body: ReplyDto, @Body() id: string){
    await this.contactService.ReplyMessage(body, id)
  }
}
