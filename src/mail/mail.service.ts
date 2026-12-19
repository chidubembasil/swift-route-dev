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

        this.from = `Swift Route Carriers Inc <${this.senderEmail}>`;
    }

    private async sendEmail(options: {
        to: string;
        subject: string;
        html: string;
        replyTo?: string;
    }) {
        // MAIL_DRY_RUN=1 (local testing): log the email instead of sending it.
        if (this.config.get<string>('MAIL_DRY_RUN') === '1') {
            this.logger.log(`[dry run] to ${options.to}: ${options.subject}\n${options.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`);
            return { dryRun: true };
        }
        const res = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'api-key': this.apiKey,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
            body: JSON.stringify({
                sender: { name: 'Swift Route Carriers Inc', email: this.senderEmail },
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
                subject: 'Swift Route Carriers Inc: your desk sign-in code',
                html: `
                    <h2>Swift Route Carriers Inc desk sign-in</h2>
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

    private async tryToSend(what: string, options: { to: string; subject: string; html: string; replyTo?: string }) {
        try {
            return await this.sendEmail(options);
        } catch (error) {
            this.logger.error(`Failed to send ${what}`, error instanceof Error ? error.stack : JSON.stringify(error));
            throw new InternalServerErrorException(`Unable to send the ${what}.`);
        }
    }

    // The desk sends a price or an answer to a customer.
    async sendReply(to: string, subject: string, message: string) {
        return this.tryToSend('reply', {
            to,
            replyTo: this.config.get<string>('ADMIN_EMAIL'),
            subject,
            html: `<p>${this.escape(message).replace(/\n/g, '<br>')}</p><p>Swift Route Carriers Inc</p>`,
        });
    }

    // The customer gets their price straight after asking for a quote.
    async sendQuotePrice(to: string, name: string, from: string, dest: string, price: string) {
        return this.tryToSend('price email', {
            to,
            replyTo: this.config.get<string>('ADMIN_EMAIL'),
            subject: `Your Swift Route Carriers Inc price: $${price}`,
            html: `
                <p>Hi ${this.escape(name.split(' ')[0])},</p>
                <p>Your price for ${this.escape(from)} to ${this.escape(dest)} is <strong>$${this.escape(price)}</strong>, all-in.</p>
                <p>Reply to this email or call us to book it.</p>
                <p>Swift Route Carriers Inc</p>
            `,
        });
    }

    // Sent when a quote is booked: the customer's tracking number.
    async sendBookingConfirmed(to: string, name: string, trackingNumber: string) {
        return this.tryToSend('booking email', {
            to,
            replyTo: this.config.get<string>('ADMIN_EMAIL'),
            subject: `Booked: your tracking number is ${trackingNumber}`,
            html: `
                <p>Hi ${this.escape(name.split(' ')[0])},</p>
                <p>Your delivery is booked. Your tracking number is <strong>${this.escape(trackingNumber)}</strong>.</p>
                <p>Track it any time on our website with this number and your email address.</p>
                <p>Swift Route Carriers Inc</p>
            `,
        });
    }
}
