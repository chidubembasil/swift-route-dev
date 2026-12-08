import { WebSocketGateway, SubscribeMessage, MessageBody, WebSocketServer } from '@nestjs/websockets';
import { ContactsService } from './contacts.service.js';
import type { Server } from 'socket.io';
import { OnModuleInit } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto.js';
// import {
//   ApiOkResponse,
//   ApiOperation,
//   ApiTags,
//   ApiUnauthorizedResponse,
// } from '@nestjs/swagger';

@WebSocketGateway(
  {
    cors: {
      origin: " https://swift-van-ventures.lovable.app/"
    }
  }
)

// @ApiTags('Contact Form')
export class ContactsGateway  implements OnModuleInit{
  @WebSocketServer()
  server: Server;

  onModuleInit() {
    this.server.on('connection', (socket)=>{
      console.log(socket.id)
      console.log(socket.connected)
    })
  }

  constructor(private readonly contactsService: ContactsService) {}


  // @ApiOperation({ summary: 'Contact form for the customers (websocket)' })
  //   @ApiOkResponse({
  //     description: 'Contact form',
  //     schema: {
  //       example: {
  //         name: "basil",
  //         email: "basil@gmail.com",
  //         phone: "12345678901",
  //         subject: "Swift Price",
  //         message:"The price is moderate"
  //       },
  //     },
  //   })
  //   @ApiUnauthorizedResponse({ description: 'Invalid credentials' })
  @SubscribeMessage('createContact')
  create(@MessageBody() dto: ContactDto) {
    return this.contactsService.contactDetails(dto);
  }

}
