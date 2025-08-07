import { Injectable } from '@nestjs/common';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { UpdateAdminDto } from '../dto/update-admin.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Admin } from '../entities/admin.entity';
import { Repository } from 'typeorm';


@Injectable()
export class AdminsService {
  constructor(
    @InjectRepository(Admin)
    private adminsRepository : Repository<Admin>
  ) {}
  async create(createAdminDto: CreateAdminDto) {
    const admin = this.adminsRepository.create(createAdminDto)
    this.adminsRepository.save(admin)
    return { result :'This action adds a new admin'};
  }

  findAll() {
    return `This action returns all admins`;
  }

  async findOne(phoneNumber: string) {
    const admin = await this.adminsRepository.findOne({where : {phone : phoneNumber}})
    return admin;
  }

  update(id: number, updateAdminDto: UpdateAdminDto) {
    return `This action updates a #${id} admin`;
  }

  remove(id: number) {
    return `This action removes a #${id} admin`;
  }
  async me (id : number) {
    const admin = await this.adminsRepository.findOne({where : {id : id}})
    console.log(id)
    return {
      result : admin
    }
  }
}
