import { ApiProperty } from "@nestjs/swagger";
import { CreateAdminDto } from "../create-admin.dto";
import { Type } from 'class-transformer';


export class ReadAdminDto  {
    @ApiProperty({type : CreateAdminDto , isArray : true})
    @Type(() => CreateAdminDto)
    result : CreateAdminDto[]
}