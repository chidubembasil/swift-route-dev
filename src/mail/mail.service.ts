import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    private resend: Resend;

    constructor(private readonly config: ConfigService) {
        this.resend = new Resend(this.config.getOrThrow<string>('RESEND_API_KEY'));
    }


    async sendOtpCode(email: string, code:string){
        try{
            const {data, error} = await this.resend.emails.send({
                from: 'chidbasil@gmail.com',
                to: email,
                subject: 'Swift Route OTP Code for Admin Login',
                html: `<p>Your OTP code is: <strong>${code}</strong></p>`,
            })

            if(error){
                throw new Error(`Failed to send OTP code: ${error}`)
            }
            return data;
        }catch(error){
            throw new Error(`Failed to send OTP code: ${error}`)
        }
    }


    //This is for the admin to send the customer an email based one what the customer sends on the contact form
    async ContactForm(name: string, email: string, subject: string, message: string ){
        try{
            const {data, error} = await this.resend.emails.send({
                from: 'chidbasil@gmail.com',
                to: email,
                subject: subject,
                html: `<p>From: ${name}, \n Message: ${message}</p>`,
            })

            if(error){
                throw new Error(`Failed to send OTP code: ${error}`)
            }
            return data;
        }catch(error){
            throw new Error(`Failed to send OTP code: ${error}`)
        }
    }
}