import { forwardRef, Module } from '@nestjs/common';
import { FaqsService } from './faqs.service';
import { FaqsController } from './faqs.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Faq } from './entities/faq.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports : [TypeOrmModule.forFeature([Faq]) , forwardRef(() => AuthModule)] ,
  controllers: [FaqsController],
  providers: [FaqsService],
})
export class FaqsModule {}
