import { Injectable } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminEvents } from '../realtime/admin-events.service.js';

@Injectable()
export class ContactsService {
    constructor(
        private readonly prisma : PrismaService,
        private readonly events : AdminEvents,
    ){}

    // Saves a note from the contact form and tells any signed-in admin straight away
    async contactDetails(dto: ContactDto){
        const saved = await this.prisma.contactForm.create({
            data:{
                name: dto.name,
                email: dto.email,
                phoneNumber: dto.phone ?? '',
                subject: dto.subject,
                message: dto.message
            }
        })
        this.events.emit('contact:new', saved)
        return { id: saved.id }
    }
}
