
import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    private resend: Resend;
    private readonly logger = new Logger(MailService.name);

    constructor(private readonly config: ConfigService) {
        this.resend = new Resend(
            this.config.getOrThrow<string>('RESEND_API_KEY'),
        );
    }

    async sendOtpCode(email: string, code: string) {
        try {
            const { data, error } = await this.resend.emails.send({
                from: 'Swift Route <onboarding@resend.dev>',
                to: email,
                subject: 'Swift Route OTP Code for Admin Login',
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
                from: 'Swift Route <noreply@yourverifieddomain.com>',
                to: email,
                subject,
                html: `
                    <h2>${subject}</h2>
                    <p><strong>From:</strong> ${name}</p>
                    <p>${message}</p>
                `,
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
