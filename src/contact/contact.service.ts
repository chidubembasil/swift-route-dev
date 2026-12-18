import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto.js';
import { ReplyDto } from './dto/reply.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
import { TrackingGateway } from '../tracking/tracking.gateway.js';


@Injectable()
export class ContactService {
    private readonly logger = new Logger(ContactService.name)

    constructor(
        private readonly prisma : PrismaService,
        private readonly mail : MailService,
        private readonly live : TrackingGateway,
    ){}

    async contactDetails(dto: ContactDto){
        let saved
        try{
            saved = await this.prisma.contactForm.create({
                data:{
                    name: dto.name,
                    email: dto.email,
                    phoneNumber: dto.phone ?? '',
                    subject: dto.subject,
                    message: dto.message
                }
            })
        }catch(e){
            this.logger.error('Saving a contact message failed', e as Error)
            throw new InternalServerErrorException('Message failed to send')
        }
        this.live.toAdmins('contact:new', saved)

        // The message is saved, so a mail failure doesn't lose it: the desk still shows it.
        try{
            await this.mail.receiveContactMessage(dto.name, dto.email, dto.subject, dto.message)
        }catch{ /* logged in MailService */ }

        return { ok: true, id: saved.id }
    }

    // Admin: every message, newest first, with the reply if there is one.
    async list(){
        return this.prisma.contactForm.findMany({ orderBy: { createdAt: 'desc' }, include: { reply: true } })
    }

    // Admin: email a customer. With contactId the reply is saved on that message.
    async reply(dto: ReplyDto, admin?: { email?: string }){
        await this.mail.sendReply(dto.email, dto.subject, dto.message)
        if (dto.contactId){
            const data = { name: admin?.email ?? 'Swift Route Carriers', email: dto.email, subject: dto.subject, message: dto.message }
            await this.prisma.reply.upsert({
                where: { contactId: dto.contactId },
                create: { ...data, contactId: dto.contactId },
                update: data,
            }).catch((e) => this.logger.error('Saving the reply failed (the email was sent)', e as Error))
        }
        return { ok: true }
    }
}
