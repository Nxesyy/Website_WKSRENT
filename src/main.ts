import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Mengaktifkan CORS agar frontend dapat mengakses API ini
  app.enableCors({
    origin: true, // Mengizinkan semua origin, atau ganti dengan origin spesifik misalnya 'http://localhost:3000'
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe(),
  )

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
