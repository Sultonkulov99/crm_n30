import { ApiProperty } from "@nestjs/swagger"
import { Transform } from "class-transformer"
import { IsArray, IsDateString, IsInt, IsNumber, IsOptional, IsString } from "class-validator"
import { WeekDays } from "generated/prisma/enums"

export class CreateGroupDto {
    @ApiProperty()
    @IsString()
    name!: string

    @ApiProperty()
    @IsNumber()
    course_id!: number

    @ApiProperty()
    @IsNumber()
    room_id!: number

    @ApiProperty()
    @IsString()
    start_time!: string

    @ApiProperty()
    @IsDateString()
    start_date!: Date

    @ApiProperty()
    @IsArray()
    week_days!: WeekDays[]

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
    teacherIds?: number[];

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
    studentIds?: number[];
}
