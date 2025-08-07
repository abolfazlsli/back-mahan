import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateAuthDto {}

export class SingInDto {
    @ApiProperty()
    @IsString()
    adminphone : string;
    @ApiProperty()
    @IsString()
    pass : string;

}