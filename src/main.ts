import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // удаляет свойства, которых нет в DTO
      forbidNonWhitelisted: true, // выбрасывает ошибку при лишних свойствах
      transform: true, // автоматически трансформирует типы
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
