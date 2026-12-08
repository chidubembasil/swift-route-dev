
import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { ConfigService } from '@nestjs/config';

// Text typed by people goes into HTML emails, so it must not be able to add markup
const escapeHtml = (t: string) =>
    t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

@Injectable()
export class MailService {
    private resend: Resend;
    private readonly logger = new Logger(MailService.name);

    // MAIL_FROM must be an address on a domain verified in Resend, e.g. "Swift Route <desk@swiftroute.ca>".
    // Without one, Resend's test sender only delivers to the Resend account owner's own inbox.
    private readonly from: string;
    private readonly replyTo?: string;

    constructor(private readonly config: ConfigService) {
        this.from = this.config.get<string>('MAIL_FROM') ?? 'Swift Route <onboarding@resend.dev>';
        this.replyTo = this.config.get<string>('MAIL_REPLY_TO') || undefined;
        this.resend = new Resend(
            this.config.getOrThrow<string>('RESEND_API_KEY'),
        );
    }

    async sendOtpCode(email: string, code: string) {
        try {
            const { data, error } = await this.resend.emails.send({
                from: this.from,
                to: email,
                subject: 'Your Swift Route sign-in code',
                html: `
                    <h2>Swift Route Admin Login</h2>
                    <p>Your OTP code is:</p>
                    <h1>${code}</h1>
                    <p>If you did not request this code, please ignore this email.</p>
                `,
            });

            if (error) {
                this.logger.error(
                    `Resend OTP error: ${JSON.stringify(error)}`,
                );

                throw new InternalServerErrorException(
                    'Unable to send OTP email.',
                );
            }

            return data;
        } catch (error) {
            this.logger.error(
                'Failed to send OTP email',
                error instanceof Error ? error.stack : JSON.stringify(error),
            );

            if (error instanceof InternalServerErrorException) {
                throw error;
            }

            throw new InternalServerErrorException(
                'Unable to send OTP email.',
            );
        }
    }

    // Admin sends an email response to a customer who submitted the contact form.
    async ContactForm(
        name: string,
        email: string,
        subject: string,
        message: string,
    ) {
        try {
            const { data, error } = await this.resend.emails.send({
                from: this.from,
                to: email,
                replyTo: this.replyTo,
                subject,
                text: message,
                html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#161616">${escapeHtml(message).replace(/\n/g, '<br>')}</div>
                    <p style="font-family:Arial,sans-serif;font-size:13px;color:#5f5b52;margin-top:24px">${escapeHtml(name)}</p>`,
            });

            if (error) {
                this.logger.error(
                    `Resend contact email error: ${JSON.stringify(error)}`,
                );

                throw new InternalServerErrorException(
                    'Unable to send contact email.',
                );
            }

            return data;
        } catch (error) {
            this.logger.error(
                'Failed to send contact email',
                error instanceof Error ? error.stack : JSON.stringify(error),
            );

            if (error instanceof InternalServerErrorException) {
                throw error;
            }

            throw new InternalServerErrorException(
                'Unable to send contact email.',
            );
        }
    }
}
