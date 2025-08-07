import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as basicAuth from "express-basic-auth"


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(
    ["/swagger"] ,
    basicAuth({
      challenge : true ,
      users : {
        admin : "admin"
      }
    })
  )
  const config = new DocumentBuilder()
    .setTitle('mahan swagger')
    .setVersion('1.0') 
    .addTag('users', 'Operations related to users')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'access-token',
    )
    .build();
    app.enableCors(
      {
        origin : ["http://localhost:5174" , "http://localhost:5173"] ,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      }
    )
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('swagger', app, document);
    await app.listen(process.env.PORT ?? 3001);

}
bootstrap();
