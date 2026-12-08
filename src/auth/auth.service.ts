import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminLoginDto } from './dto/admin-login.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminOtpDto } from './dto/admin-otp.dto.js';
import * as bcrypt from 'bcryptjs';
import { createHash } from 'crypto';



const hashToken = (token: string) =>
    createHash('sha256').update(token).digest('hex');


@Injectable()
export class AuthService {
    constructor(
        private readonly jwt: JwtService,
        private readonly prisma: PrismaService,
    ) {}

    //Admin login function
    async AdminLogin(data:AdminLoginDto, otpData:AdminOtpDto){
        try{

            // Check if the user exists in the database
            const existingUser = await this.prisma.admin.findUnique({
                where: {email: data.email }
            })


            // If the user does not exist, throw a NotFoundException
            if(!existingUser){
                throw new NotFoundException('User is not an Admin')
            }


            // Compare the provided password with the stored password hash
            const isPasswordValid = await bcrypt.compare(data.password, existingUser.passwordHash)
            if(!isPasswordValid){
                throw new UnauthorizedException('Invalid password')
            }


            //verify the otp code
            const otp = await this.prisma.adminOtp.findUnique({
                where: { adminId: existingUser.id }
            })
            if (!otp) {
                throw new UnauthorizedException('Invalid or expired OTP');
            }

            const isOtpValid = await bcrypt.compare(otpData.code, otp.otpCodeHash)
            if(!isOtpValid){
                throw new UnauthorizedException('Invalid OTP code')
            }

            // Check if the OTP has expired
            if (otp.expiresAt < new Date()){
                throw new UnauthorizedException('OTP code has expired')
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
            throw new UnauthorizedException(e)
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