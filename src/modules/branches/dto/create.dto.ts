import { ApiProperty } from "@nestjs/swagger";
import { IsPhoneNumber, IsString, MinLength, MaxLength, IsNumber, } from "class-validator";


export class CreateBranchDto {
    @ApiProperty()
    @IsString()
    @MinLength(3)
    @MaxLength(20)
    name!: string;

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone!: string;

    @ApiProperty()
    @IsString()
    address!: string;
}
