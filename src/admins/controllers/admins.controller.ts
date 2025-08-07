import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe, UseGuards, Request, Req } from '@nestjs/common';
import { AdminsService } from '../services/admins.service';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { UpdateAdminDto } from '../dto/update-admin.dto';
import { ApiOkResponse } from '@nestjs/swagger';
import { AdminAddResponce } from '../dto/res/responce-admin.add.dto';
import { ReadAdminDto } from '../dto/res/read-admins.dto';
import { AuthGuard } from '../../auth/guard/auth.guard';
import { Request as Rqs } from 'express';



@Controller('admins')
export class AdminsController {
  constructor(private readonly adminsService: AdminsService) {}

  @Post()
  @UseGuards(AuthGuard)
  @UsePipes(new ValidationPipe({
    whitelist : true ,
    forbidNonWhitelisted : true ,
    transform : true
  }))
  @ApiOkResponse({description : "admin added sucess" , type : AdminAddResponce})
  create(@Body() createAdminDto: CreateAdminDto , @Req() req : any) {
    console.log(createAdminDto , req.user)
    return this.adminsService.create(createAdminDto);
  }

  @Get()
  @UseGuards(AuthGuard)
  @ApiOkResponse({description : "Reading all admins" , type : ReadAdminDto })
  findAll() {
    return this.adminsService.findAll();
  }


  @Get("me")
  @UseGuards(AuthGuard)
  sendMe (@Req() req) {
    console.log(req.user.sub)
    return this.adminsService.me(req.user.sub)
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  findOne(@Param('id') id: string) {
    return this.adminsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id') id: string, @Body() updateAdminDto: UpdateAdminDto) {
    return this.adminsService.update(+id, updateAdminDto);
  }



  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.adminsService.remove(+id);
  }
}
