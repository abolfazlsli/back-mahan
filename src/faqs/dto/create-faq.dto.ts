import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateFaqDto {
    @IsString({message : "مقدار سوال حتما باید رشته باشد"})
    @IsNotEmpty()
    @ApiProperty()
    question : string
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    answar : string
}
