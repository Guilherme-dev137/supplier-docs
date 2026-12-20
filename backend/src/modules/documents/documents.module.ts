
import { Module } from '@nestjs/common';

import { PrismaModule } from '../../prisma/prisma.module.js';

import { DemoAuthModule } from '../auth/demo-auth.module.js';

import { DocumentsController } from './documents.controller.js';

import { DocumentsService } from './documents.service.js';

@Module({
  imports: [
    PrismaModule,
    DemoAuthModule,
  ],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
