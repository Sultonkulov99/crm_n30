import { ApiProperty } from "@nestjs/swagger"
import { IsArray, IsDecimal, IsNumber, IsString } from "class-validator"

export class CreateCourseDto {
    @ApiProperty()
    @IsString()
    name!: string

    @ApiProperty()
    @IsNumber()
    duration_hours!: number

    @ApiProperty()
    @IsNumber()
    duration_month!: number

    @ApiProperty()
    @IsDecimal()
    price!: number

    @ApiProperty()
    @IsString()
    description!: string

    @ApiProperty({example:[1,2],type:Number})
    @IsArray()
    branchIds!: number[]
}
