
import { NestFactory } from '@nestjs/core';
import {
  SwaggerModule,
  DocumentBuilder,
} from '@nestjs/swagger';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin:
      process.env.FRONTEND_URL ??
      'http://localhost:3000',
  });

  app.enableShutdownHooks();

  const config = new DocumentBuilder()
    .setTitle('SupplierDocs API')
    .setDescription(
      'API REST para gestão e aprovação de documentos de fornecedores. Desenvolvida para o case técnico da Moura.',
    )
    .setVersion('1.0.0')
    .addApiKey(
      {
        type: 'apiKey',
        name: 'x-demo-user-id',
        in: 'header',
        description: 'ID do usuário de demonstração.',
      },
      'demo-user',
    )
    .build();

  const document = SwaggerModule.createDocument(
    app,
    config,
  );

  SwaggerModule.setup('api/docs', app, document);

  await app.listen(
    process.env.PORT ?? 3001,
    '0.0.0.0',
  );
}

bootstrap();
