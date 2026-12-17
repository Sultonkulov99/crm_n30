import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNumber, IsPositive, IsString } from "class-validator";

export class CreateRoomDto {
    @ApiProperty()
    @IsString() 
    name!: string;

    @IsNumber()
    @IsPositive()
    @IsInt()
    @ApiProperty()
    capacity!: number;
}