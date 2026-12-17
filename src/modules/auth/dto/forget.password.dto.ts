import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsNumber, IsPhoneNumber, IsString, MinLength } from "class-validator"

export class ForgetPasswordDto {
    @ApiProperty({ example: "+998975661099" })
    @IsPhoneNumber("UZ")
    @IsNotEmpty()
    phone!: string

    @ApiProperty({ example: "Benazir99!" })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    newPassword!: string

    @ApiProperty()
    @IsNumber()
    code! : number
}

export class SendOtpDto {
    @ApiProperty({ example: "+998975661099" })
    @IsPhoneNumber("UZ")
    @IsNotEmpty()
    phone!: string
}