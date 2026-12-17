import { ApiProperty } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsDateString, IsEmail, IsEnum, IsInt, IsPhoneNumber, IsString, MinLength } from "class-validator"
import { Roles } from "generated/prisma/enums"

export class CreateStaffDto {

    @ApiProperty()
    @IsString()
    fullname!: string

    @ApiProperty()
    @IsEnum(Roles)
    role!: Roles

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone!: string

    @ApiProperty()
    @IsEmail()
    email!: string

    @ApiProperty()
    @IsDateString()
    birthdate!: Date

    @ApiProperty()
    @IsString()
    @MinLength(6)
    password!: string

    @ApiProperty()
    @Type(() => Number)
    @IsInt()
    branch_id!: number
}
