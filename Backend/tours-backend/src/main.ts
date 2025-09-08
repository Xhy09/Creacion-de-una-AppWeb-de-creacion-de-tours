import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // ✅ HABILITA CORS - Añade estas líneas
  app.enableCors({
    origin: 'http://localhost:5173', // URL de tu frontend
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(3000);
  console.log(`Server running on http://localhost:3000`);
}
bootstrap();