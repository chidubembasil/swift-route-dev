import { Body, Controller, HttpCode, HttpStatus, Post,  UseGuards } from '@nestjs/common';
import {
    ApiOkResponse,
    ApiOperation,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { AdminLoginOtpDto } from './dto/admin-login-otp.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { AuthGuard } from './auth.guard.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin login with email, password and OTP code' })
  @ApiOkResponse({
    description: 'Returns an access token and a refresh token',
    schema: {
      example: { accessToken: 'eyJhbGciOi...', refreshToken: 'eyJhbGciOi...' },
    },
  })
  @ApiUnauthorizedResponse({ description: 'Invalid credentials or OTP' })
  login(@Body() body: AdminLoginOtpDto) {
    return this.authService.AdminLogin(body, body);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Exchange a refresh token for a new token pair' })
  @ApiOkResponse({
      description: 'Returns a new access token and a new refresh token',
      schema: {
        example: { accessToken: 'eyJhbGciOi...', refreshToken: 'eyJhbGciOi...' },
      },
  })
  @ApiUnauthorizedResponse({ description: 'Invalid or expired refresh token' })
  refresh(@Body() body: RefreshTokenDto) {
    return this.authService.refreshTokens(body.refreshToken);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log out and invalidate the refresh token' })
  @ApiOkResponse({ schema: { example: { message: 'Logged out' } } })
  @ApiUnauthorizedResponse({ description: 'Invalid or expired refresh token' })
  logout(@Body() body: RefreshTokenDto) {
    return this.authService.logout(body.refreshToken);
  }
}