import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { AdminRole } from "../enums/admin.enum";

@Entity()
export class Admin {
    @PrimaryGeneratedColumn()
    id : number;
    
    @Column({unique : true , nullable : false})
    phone : string;


    
    @Column({nullable : false})
    firstName : string;
    @Column({nullable : false})
    lastName : string;
    @Column({nullable : false})
    fullname : string; 

    @Column({nullable : true})
    password : string

    @Column({
        type : "enum" ,
        enum :AdminRole ,
        default : AdminRole.ADMIN
    })
    role : AdminRole;
}
