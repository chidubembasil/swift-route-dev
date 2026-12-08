import { Injectable } from '@nestjs/common';
import { generateOtpCode } from '../common/utils/generate-otp.js';
import * as bcrypt from 'bcryptjs';
import  { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';


@Injectable()
export class OtpService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly mail: MailService,
    ) {}

    async createOtpSettings(email: string, adminId: string) {
        const otpCode = generateOtpCode();

        const salt = await bcrypt.genSalt(10);
        const hashedOtpCode = await bcrypt.hash(otpCode, salt);

        await this.prisma.adminOtp.upsert({
            where: { adminId },
            update: {
                otpCodeHash: hashedOtpCode,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000), // Expires in 5 minutes
                verified: false,
            },
            create: {
                adminId,
                otpCodeHash: hashedOtpCode,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000), // Expires in 5 minutes
                verified: false,
            },
        });

        await this.mail.sendOtpCode(email, otpCode);

        return true

    }
}
