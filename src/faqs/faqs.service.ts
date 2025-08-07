import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateFaqDto } from './dto/create-faq.dto';
import { UpdateFaqDto } from './dto/update-faq.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Faq } from './entities/faq.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FaqsService {
  constructor(
    @InjectRepository(Faq)
    private faqRepository : Repository<Faq>
  ) {}
  async create(createFaqDto: CreateFaqDto) : Promise<any> {
    const faq = await this.faqRepository.create(createFaqDto)
    return this.faqRepository.save(faq);
  }

  async findAll() : Promise<any> {
    const faqs = await this.faqRepository.find();
    
    return {
      data : faqs
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} faq`;
  }

  update(id: number, updateFaqDto: UpdateFaqDto) {
    return `This action updates a #${id} faq`;
  }

  async remove(id: number) : Promise<any> {
    const faq = await this.faqRepository.findOne({where : {id : id}})
    if (!faq) return new BadRequestException("سوال یافت نشد ")
    this.faqRepository.delete(faq)
    return {
      result : {
        massage : "سوال حذف شد "
      }
    }
  }
}
