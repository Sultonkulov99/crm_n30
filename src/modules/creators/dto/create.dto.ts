import { ApiProperty } from "@nestjs/swagger";
import { IsAlpha, IsPhoneNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateCreatorDto {
    @ApiProperty()
    @IsString()
    @MinLength(3)
    @MaxLength(20)
    fullname!: string;

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone!: string;

    @ApiProperty()
    @MinLength(6)
    @MaxLength(20)
    @IsString()
    password!: string;
}