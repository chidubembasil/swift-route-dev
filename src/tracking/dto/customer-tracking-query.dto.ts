import { IsNotEmpty, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Query parameter required to authorize public customer tracking access.
export class CustomerTrackingQueryDto {
  @ApiProperty({ example: 'john.doe@example.com' })
  @IsNotEmpty()
  @IsEmail()
  customerEmail: string;
}
