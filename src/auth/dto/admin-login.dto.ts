import { IsString, IsNotEmpty, IsEmail, MaxLength, MinLength } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

//Admin Login Dto
export class AdminLoginDto{
    //Email Input
    @ApiProperty({example: 'johnDoe@gmail.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    //Password Input
    @ApiProperty({example: 'johnDoe1', maxLength: 72, minLength: 5})
    @IsString()
    @MaxLength(72)
    @MinLength(5)
    @IsNotEmpty()
    password: string;
}