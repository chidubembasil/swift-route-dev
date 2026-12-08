import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
import { ReplyDto } from './dto/reply.dto.js';

@Injectable()
export class ContactService {
    constructor(
        private readonly prisma : PrismaService,
        private readonly mail : MailService
    ){}

    async ReplyMessage(dto: ReplyDto, id: string){
        try{
           // const findContact = await this.prisma.contactForm.findUnique
        const msgName = "Swift Route Carriers Inc"
        const reply = await this.prisma.reply.create({
            data:{
                name: msgName,
                email: dto.email,
                subject: dto.subject,
                message: dto.message,
                contactId: id
            }
        })
        await this.mail.ContactForm(msgName, reply.email, reply.subject, reply.message)
    }catch(error){
            throw new UnauthorizedException(`Message failed to send: ${error}`)
        }
    }
}
