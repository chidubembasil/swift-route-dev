import { Controller, Post } from '@nestjs/common';
import { OtpService } from './otp.service.js';

@Controller('otp')
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @Post('generate')
  async generateOtp(){
    // return await this.otpService.createOtpSettings();
  }
}
