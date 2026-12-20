
import { Module } from '@nestjs/common';

import { PrismaModule } from '../../prisma/prisma.module.js';
import { DemoAuthGuard } from './demo-auth.guard.js';
import { DemoUsersController } from './demo-users.controller.js';

@Module({
  imports: [PrismaModule],
  controllers: [DemoUsersController],
  providers: [DemoAuthGuard],
  exports: [DemoAuthGuard],
})
export class DemoAuthModule {}
