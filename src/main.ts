import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Turn on DTOfor the whole app
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //stripproperties not in the dto
      transform: true, //convert payloads to dto class instances
    })
  )
  app.enableCors(); //enable cors
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
