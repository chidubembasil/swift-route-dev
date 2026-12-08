import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
// import { ReplyDto } from './dto/reply.dto.js';


@Injectable()
export class ContactService {
    constructor(
        private readonly prisma : PrismaService,
        private readonly mail : MailService
    ){}

    async contactDetails(dto: ContactDto){
        try{
            await this.prisma.contactForm.create({
                data:{
                    name: dto.name,
                    email: dto.email,
                    phoneNumber: dto.phone,
                    subject: dto.subject,
                    message: dto.message

                }
            })
            await this.mail.receiveContactMessage(dto.name, dto.email, dto.subject, dto.message)

            return "Message was sent successfully"

        }catch(e){
            throw new UnauthorizedException(`Message failed to send: ${e}`)
        }
    }




}