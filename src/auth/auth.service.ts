import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminLoginDto } from './dto/admin-login.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminOtpDto } from './dto/admin-otp.dto.js';
import * as bcrypt from 'bcryptjs';
import { createHash, randomInt } from 'crypto';
import { MailService } from '../mail/mail.service.js';



// One message for every sign-in failure, so nobody can find out which emails are admins
const WRONG = 'Wrong email, password or code'

const hashToken = (token: string) =>
    createHash('sha256').update(token).digest('hex');


@Injectable()
export class AuthService {
    private readonly log = new Logger(AuthService.name);

    constructor(
        private readonly jwt: JwtService,
        private readonly prisma: PrismaService,
        private readonly mail: MailService,
    ) {}

    //Step 1: send an OTP to the admin's email
    async requestOtp(email: string){
        // Same response either way, so nobody can discover which emails are admins
        const response = { message: 'If that email is an admin, a code has been sent' }

        const admin = await this.prisma.admin.findUnique({
            where: { email }
        })
        if (!admin) return response

        const code = randomInt(100000, 1000000).toString()
        const otpCodeHash = await bcrypt.hash(code, 10)
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000) // 5 minutes

        // A new request replaces the old code
        await this.prisma.adminOtp.upsert({
            where: { adminId: admin.id },
            update: { otpCodeHash, expiresAt },
            create: { adminId: admin.id, otpCodeHash, expiresAt },
        })

        await this.mail.sendOtpCode(admin.email, code)

        return response
    }

    //Step 2: Admin login function
    async AdminLogin(data:AdminLoginDto, otpData:AdminOtpDto){
        try{

            // Check if the user exists in the database
            const existingUser = await this.prisma.admin.findUnique({
                where: {email: data.email }
            })


            // If the user does not exist, throw a NotFoundException
            if(!existingUser){
                throw new UnauthorizedException(WRONG)
            }


            // Compare the provided password with the stored password hash
            const isPasswordValid = await bcrypt.compare(data.password, existingUser.passwordHash)
            if(!isPasswordValid){
                throw new UnauthorizedException(WRONG)
            }


            //verify the otp code
            const otp = await this.prisma.adminOtp.findUnique({
                where: { adminId: existingUser.id }
            })
            if (!otp) {
                throw new UnauthorizedException(WRONG)
            }

            const isOtpValid = await bcrypt.compare(otpData.code, otp.otpCodeHash)
            if(!isOtpValid){
                throw new UnauthorizedException(WRONG)
            }

            // Check if the OTP has expired
            if (otp.expiresAt < new Date()){
                throw new UnauthorizedException('That code has expired. Ask for a new one.')
            }

            // Use up the OTP so it only works once
            const used = await this.prisma.adminOtp.deleteMany({
                where: { adminId: existingUser.id, otpCodeHash: otp.otpCodeHash }
            })
            if (used.count !== 1){
                throw new UnauthorizedException('That code was already used. Ask for a new one.')
            }

            // Generate a JWT token for the authenticated user
            const payload = {sub: existingUser.id, email: data.email}
            const accessToken = await this.jwt.signAsync(payload, {
                secret: process.env.JWT_ACCESS_SECRET,
                expiresIn: '15m'
            })

            //Refresh Token
            const refreshToken = await this.jwt.signAsync(payload, {
                secret: process.env.JWT_REFRESH_SECRET,
                expiresIn: '1hr'
            })


            // Store the hashed refresh token on the admin row
            await this.prisma.admin.update({
                where: { id: existingUser.id },
                data: { refreshTokenHash: hashToken(refreshToken) },
            })

            return { accessToken, refreshToken}

        }catch(e){
            if (e instanceof UnauthorizedException) throw e
            this.log.error(e instanceof Error ? e.stack : String(e))
            throw new UnauthorizedException(WRONG)
        }
    }

    //Verify Refresh Token 
    async verifyRefreshToken(token: string){
        // 1. Signature + expiry
        let payload: { sub: string; email: string }
        try {
            payload = await this.jwt.verifyAsync(token, {
                secret: process.env.JWT_REFRESH_SECRET,
            })
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token')
        }

        // 2. Compare against the hash stored on the admin row
        const admin = await this.prisma.admin.findUnique({
            where: { id: payload.sub },
        })

        if (!admin || !admin.refreshTokenHash || admin.refreshTokenHash !== hashToken(token)) {
            throw new UnauthorizedException('Invalid refresh token')
        }

        return admin
    }

    //Exchange a valid refresh token for a new pair (rotation)
    async refreshTokens(incomingToken: string){
        const admin = await this.verifyRefreshToken(incomingToken)

        const newPayload = { sub: admin.id, email: admin.email }
        const accessToken = await this.jwt.signAsync(newPayload, {
            secret: process.env.JWT_ACCESS_SECRET,
            expiresIn: '15m'
        })
        const refreshToken = await this.jwt.signAsync(newPayload, {
            secret: process.env.JWT_REFRESH_SECRET,
            expiresIn: '1hr'
        })

        await this.prisma.admin.update({
            where: { id: admin.id },
            data: { refreshTokenHash: hashToken(refreshToken) },
        })

        return { accessToken, refreshToken }
    }

    //Logout: clear the stored refresh token hash
    async logout(refreshToken: string){
        const admin = await this.verifyRefreshToken(refreshToken)

        await this.prisma.admin.update({
            where: { id: admin.id },
            data: { refreshTokenHash: null },
        })

        return { message: 'Logged out' }
    }

}