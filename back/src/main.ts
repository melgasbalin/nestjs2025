import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3001;

  // Configuración de Swagger (OpenAPI)
  const config = new DocumentBuilder()
    .setTitle('NestJS Template API')
    .setDescription(
      'Documentación de la API para el proyecto Template de NestJS.',
    )
    .setVersion('1.0')
    .addBearerAuth() // Para endpoints protegidos con JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('doc', app, document); // Monta la UI de Swagger en /doc

  await app.listen(port);
}
bootstrap();
