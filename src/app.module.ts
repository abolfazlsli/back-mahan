import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminsModule } from './admins/admins.module';
import { ContactsModule } from './contacts/contacts.module';
import { PagesModule } from './pages/pages.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule , ConfigService } from '@nestjs/config';
import { Contact } from './contacts/entities/contact.entity';
import { Admin } from './admins/entities/admin.entity';
import { Page } from './pages/entities/page.entity';
import { AuthModule } from './auth/auth.module';
import { FaqsModule } from './faqs/faqs.module';
import { Faq } from './faqs/entities/faq.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal : true
    }),
    TypeOrmModule.forRootAsync({
        imports : [ConfigModule] ,
        inject : [ConfigService] ,
        useFactory : (config : ConfigService) => ({
          type : "postgres" ,
          host : config.get<string>("DB_URL") ,
          port : config.get<number>("DB_PORT") ,
          username : config.get<string>("DB_USERNAME") ,
          password : config.get<string>("DB_PASSWORD") ,
          database : config.get<string>("DB_NAME") ,
          // entities : [Contact , Admin , Page , Faq] ,
          autoLoadEntities : true ,
          synchronize : true
        })
    }) ,
    AdminsModule, ContactsModule, PagesModule, AuthModule, FaqsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
