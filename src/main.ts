import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // configuración de Swagger y prefijo global para la API
  app.setGlobalPrefix('api/v1');
  const config = new DocumentBuilder()
    .setTitle('Gym API Documentation')
    .setDescription('Esta es la documentación de la API del proyecto registro de usuarios y manejo de rutinas')
    .setVersion('1.0')
    .addBearerAuth() // Habilita la opción de autenticación Bearer en Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  // Se habilita validación global para DTOs usando pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();