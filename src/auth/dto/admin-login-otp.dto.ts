// dto/admin-login-otp.dto.ts
import { IntersectionType } from '@nestjs/swagger';
import { AdminLoginDto } from './admin-login.dto.js';
import { AdminOtpDto } from './admin-otp.dto.js';

export class AdminLoginOtpDto extends IntersectionType(AdminLoginDto, AdminOtpDto) {}