import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service.js';
import { ContactsGateway } from './contacts.gateway.js';

@Module({
  providers: [ContactsGateway, ContactsService],
})
export class ContactsModule {}
