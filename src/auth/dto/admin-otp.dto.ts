import {
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { ApiProperty } from "@nestjs/swagger"

// OTP CODE DTO
export class AdminOtpDto {

  @ApiProperty({example: 123456, minLength: 6, maxLength: 6})
  @IsNotEmpty()
  @IsString()
  @Length(6, 6)
  @Matches(/^\d{6}$/)
  code: string;
}