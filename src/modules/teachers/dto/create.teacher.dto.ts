import { ApiProperty } from "@nestjs/swagger"
import { Transform, Type } from "class-transformer"
import { IsArray, IsDateString, IsEmail, IsEnum, IsInt, IsOptional, IsPhoneNumber, IsString, MinLength } from "class-validator"
import { Gender, Roles } from "generated/prisma/enums"
import { number } from "yup"

export class CreateTeacherDto {
    @ApiProperty()
    @IsString()
    fullname!: string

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
    @IsEnum(Gender)
    gender!: Gender

    @ApiProperty()
    @IsString()
    @MinLength(6)
    password!: string

    @ApiProperty({
        type: [Number],
        required: false,
        example: [1, 2],
    })
    @IsOptional()
    @Transform(({ value }) => {
        if (value === undefined || value === null || value === "") {
            return undefined;
        }

        const result = Array.isArray(value)
            ? value
            : String(value).split(",");

        return result.map((item) => Number(String(item).trim()));
    })
    @IsArray()
    @IsInt({ each: true })
    groupIds?: number[];

    @ApiProperty()
    @Type(() => Number)
    @IsInt()
    branch_id!: number

}