import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator"

export class LoginDto {
    @ApiProperty({example:"+998975661099"})
    @IsPhoneNumber("UZ")
    @IsNotEmpty()
    phone!: string

    @ApiProperty({example:"Benazir99!"})
    @IsString()
    @IsNotEmpty()
    password!: string
}