import { ApiProperty } from "@nestjs/swagger"
import { Transform, Type } from "class-transformer"
import { IsArray, IsDate, IsDateString, IsEmail, IsEnum, IsInt, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, MinLength } from "class-validator"
import { Gender } from "generated/prisma/enums"


export class CreateStudentDto {
    @ApiProperty({ example: "John Doe" })
    @IsString()
    @IsNotEmpty()
    fullname!: string

    @ApiProperty({ example: "+998975661099" })
    @IsPhoneNumber("UZ")
    @IsNotEmpty()
    phone!: string

    @ApiProperty({ example: "john.doe@example.com" })
    @IsEmail()
    @IsNotEmpty()
    email!: string

    @ApiProperty({ example: "Benazir99!" })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password!: string

    @ApiProperty()
    @IsDateString()
    birthdate!: Date

    @ApiProperty()
    @IsEnum(Gender)
    gender!: Gender

    @ApiProperty()
    @IsString()
    photo?: string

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
