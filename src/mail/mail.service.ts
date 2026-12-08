import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    private transporter: Transporter;
    private readonly from: string;
    private readonly logger = new Logger(MailService.name);

    constructor(private readonly config: ConfigService) {
        const port = Number(this.config.getOrThrow<string>('SMTP_PORT'));
        const user = this.config.getOrThrow<string>('SMTP_USER');

        this.transporter = nodemailer.createTransport({
            host: this.config.getOrThrow<string>('SMTP_HOST'),
            port,
            secure: port === 465,
            auth: {
                user,
                pass: this.config.getOrThrow<string>('SMTP_PASS'),
            },
        });

        this.from = `Swift Route <${user}>`;
    }

    async sendOtpCode(email: string, code: string) {
        try {
            return await this.transporter.sendMail({
                from: this.from,
                to: email,
                subject: 'Swift Route OTP Code for Admin Login',
                html: `
                    <h2>Swift Route Admin Login</h2>
                    <p>Your OTP code is:</p>
                    <h1>${code}</h1>
                    <p>If you did not request this code, please ignore this email.</p>
                `,
            });
        } catch (error) {
            this.logger.error(
                'Failed to send OTP email',
                error instanceof Error ? error.stack : JSON.stringify(error),
            );

            throw new InternalServerErrorException(
                'Unable to send OTP email.',
            );
        }
    }

    private escape(text: string) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // A user sends a message and it lands in the admin's inbox.
    async receiveContactMessage(
        name: string,
        email: string,
        subject: string,
        message: string,
    ) {
        try {
            return await this.transporter.sendMail({
                from: this.from,
                to: this.config.getOrThrow<string>('ADMIN_EMAIL'),
                replyTo: email,
                subject: `Contact form: ${subject}`,
                html: `
                    <h2>${this.escape(subject)}</h2>
                    <p><strong>From:</strong> ${this.escape(name)} (${this.escape(email)})</p>
                    <p>${this.escape(message)}</p>
                `,
            });
        } catch (error) {
            this.logger.error(
                'Failed to receive contact message',
                error instanceof Error ? error.stack : JSON.stringify(error),
            );

            throw new InternalServerErrorException(
                'Unable to send your message.',
            );
        }
    }
}