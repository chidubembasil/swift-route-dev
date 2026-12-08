import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { ContactsService } from './contacts.service.js';
import { ContactDto } from './dto/contact.dto.js';
import { WS_OPTIONS } from '../common/cors.js';
import { check, wsReply } from '../common/validate.js';

@WebSocketGateway(WS_OPTIONS)
export class ContactsGateway {
  constructor(private readonly contactsService: ContactsService) {}

  // The contact form. Ack: { ok: true, id } or { ok: false, error }
  @SubscribeMessage('createContact')
  create(@MessageBody() body: unknown) {
    return wsReply(async () => this.contactsService.contactDetails(await check(ContactDto, body)));
  }
}
