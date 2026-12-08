import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service.js';
import { ContactsGateway } from './contacts.gateway.js';
import { MailService } from '../mail/mail.service.js';

@Module({
  providers: [ContactsGateway, ContactsService, MailService],
})
export class ContactsModule {}
