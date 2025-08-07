import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from '../dto/create-auth.dto';
import { UpdateAuthDto } from '../dto/update-auth.dto';
import { AdminsService } from '../../admins/services/admins.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private adminService : AdminsService ,
    private  jwtService : JwtService
  ) {}
  async singIn (adminphone : string , pass : string) : Promise<{acsess_token : string}> {
    const admin = await this.adminService.findOne(adminphone)
    if (!admin) {
      throw new UnauthorizedException("admin not found");
    }
    if (admin?.password != pass) {
      throw new UnauthorizedException("pass was not currect");
    }
    const payload = {sub : admin.id , name : admin.fullname}
    return {
      acsess_token : await this.jwtService.signAsync(payload)
    };
  }
}
