import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    private readonly apiKey: string;
    private readonly senderEmail: string;
    private readonly from: string;
    private readonly logger = new Logger(MailService.name);

    constructor(private readonly config: ConfigService) {
        this.apiKey = this.config.getOrThrow<string>('BREVO_API_KEY');
        this.senderEmail = this.config.getOrThrow<string>('EMAIL_USER');

        this.from = `Swift Route <${this.senderEmail}>`;
    }

    private async sendEmail(options: {
        to: string;
        subject: string;
        html: string;
        replyTo?: string;
    }) {
        const res = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'api-key': this.apiKey,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
            body: JSON.stringify({
                sender: { name: 'Swift Route', email: this.senderEmail },
                to: [{ email: options.to }],
                subject: options.subject,
                htmlContent: options.html,
                ...(options.replyTo && { replyTo: { email: options.replyTo } }),
            }),
        });

        const body = await res.json().catch(() => null);

        if (!res.ok) {
            throw new Error(
                `Brevo API error ${res.status}: ${JSON.stringify(body)}`,
            );
        }

        return body;
    }

    async sendOtpCode(email: string, code: string) {
        try {
            return await this.sendEmail({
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
            return await this.sendEmail({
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