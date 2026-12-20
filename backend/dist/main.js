"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_js_1 = require("./app.module.js");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_js_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableCors({
        origin: process.env.FRONTEND_URL ??
            'http://localhost:3000',
    });
    app.enableShutdownHooks();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('SupplierDocs API')
        .setDescription('API REST para gestão e aprovação de documentos de fornecedores. Desenvolvida para o case técnico da Moura.')
        .setVersion('1.0.0')
        .addApiKey({
        type: 'apiKey',
        name: 'x-demo-user-id',
        in: 'header',
        description: 'ID do usuário de demonstração.',
    }, 'demo-user')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(process.env.PORT ?? 3001, '0.0.0.0');
}
bootstrap();
//# sourceMappingURL=main.js.map