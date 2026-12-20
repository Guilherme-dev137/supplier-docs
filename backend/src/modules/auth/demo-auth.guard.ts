
import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';

import type {
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';

import type { Request } from 'express';

import { PrismaService } from '../../prisma/prisma.service.js';

export interface DemoUser {
  id: number;
  name: string;
  role: 'SUPPLIER' | 'APPROVER';
  supplierId: number | null;
}

export type DemoRequest = Request & {
  demoUser: DemoUser;
};

@Injectable()
export class DemoAuthGuard implements CanActivate {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<DemoRequest>();

    const header = request.headers['x-demo-user-id'];

    if (
      typeof header !== 'string' ||
      !/^[1-9]\d*$/.test(header)
    ) {
      throw new UnauthorizedException(
        'Informe um usuário de demonstração válido.',
      );
    }

    const userId = Number(header);

    if (!Number.isSafeInteger(userId) || userId > 2147483647) {
      throw new UnauthorizedException('Identificador inválido.');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        role: true,
        supplierId: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException(
        'Usuário não encontrado.',
      );
    }

    if (
      user.role === 'SUPPLIER' &&
      user.supplierId === null
    ) {
      throw new ForbiddenException(
        'Usuário sem fornecedor vinculado.',
      );
    }

    request.demoUser = user;

    return true;
  }
}
