import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
import { ReplyDto } from './dto/reply.dto.js';

@Injectable()
export class ContactService {
    constructor(
        private readonly prisma : PrismaService,
        private readonly mail : MailService
    ){}

    // Emails the customer, then keeps a copy. Nothing is saved if the email didn't go.
    async ReplyMessage(dto: ReplyDto){
        if (dto.contactId){
            const found = await this.prisma.contactForm.findUnique({ where: { id: dto.contactId } })
            if (!found) throw new NotFoundException('That message no longer exists')
        }
        const msgName = "Swift Route Carriers"
        await this.mail.ContactForm(msgName, dto.email, dto.subject, dto.message)
        const reply = await this.prisma.reply.create({
            data:{
                name: msgName,
                email: dto.email,
                subject: dto.subject,
                message: dto.message,
                contactId: dto.contactId ?? null
            }
        })
        return { id: reply.id, sent: true }
    }

    // Every contact-form message, newest first, with the replies sent to it
    ListMessages(){
        return this.prisma.contactForm.findMany({
            orderBy: { createdAt: 'desc' },
            take: 500,
            include: { reply: { orderBy: { createdAt: 'asc' } } },
        })
    }
}
