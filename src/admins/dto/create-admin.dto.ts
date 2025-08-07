import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsPhoneNumber, IsString } from "class-validator";
import { AdminRole } from "../enums/admin.enum";



export class CreateAdminDto {
    @IsPhoneNumber("IR" , {message : "شماره تلفن معتبر یا مال ایران نیست"})
    @ApiProperty()
    phone : string;
    @IsString()
    @ApiProperty()
    firstName : string;
    @IsString()
    @ApiProperty()
    lastName : string;
    @IsString()
    @ApiProperty()
    fullname : string; 
    @IsEnum(AdminRole , {message : "مقدار مجاز نیست"})
    role : AdminRole;
    @IsString()
    @ApiProperty()
    password : string
}
