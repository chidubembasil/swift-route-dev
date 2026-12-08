import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
// import { ReplyDto } from './dto/reply.dto.js';


@Injectable()
export class ContactsService {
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

            return "Message was sent successfully"

        }catch(e){
            throw new UnauthorizedException(`Message failed to send: ${e}`)
        }
    }


    // async ReplyMessage(dto: ReplyDto, id: string){
    //   try{
    //     // const findContact = await this.prisma.contactForm.findUnique
    //     const msgName = "Swift Route Carriers Inc"
    //     const reply = await this.prisma.reply.create({
    //       data:{
    //         name: msgName,
    //         email: dto.email,
    //         subject: dto.subject,
    //         message: dto.message,
    //         contactId: id
    //       }
    //     })

    //     await this.mail.ContactForm(msgName, reply.email, reply.subject, reply.message)
    //   }catch(error){
    //     throw new UnauthorizedException(`Message failed to send: ${error}`)
    //   }
    // }
}
