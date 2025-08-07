import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, UsePipes, ValidationPipe, UseGuards, Request } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { CreateAuthDto, SingInDto } from '../dto/create-auth.dto';
import { UpdateAuthDto } from '../dto/update-auth.dto';
import { AuthGuard } from '../guard/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';



@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @HttpCode(HttpStatus.OK)
  @UseGuards()
  @Post("login")
  @UsePipes(new ValidationPipe({
    whitelist : true ,
    forbidNonWhitelisted : true ,
    transform : true
  }))
  singIn(@Body() singInDto: SingInDto) {
    console.log(singInDto)
    return this.authService.singIn(singInDto.adminphone , singInDto.pass)
  }
  @HttpCode(HttpStatus.OK)
  @Get(":id")
  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  profile (@Request()  req) {
    return req.user
  }
  
}
