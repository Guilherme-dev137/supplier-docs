
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { Prisma } from '../../generated/prisma/client.js';

import { PrismaService } from '../../prisma/prisma.service.js';

import type { DemoUser } from '../auth/demo-auth.guard.js';

import {
  getRequiredDocumentTypes,
  getDocumentStatus,
  getOrderStatus,
} from './order.rules.js';

const orderInclude = {
  supplier: true,
  documents: {
    include: {
      type: true,
      versions: {
        orderBy: {
          version: 'desc',
        },
        select: {
          id: true,
          version: true,
          originalName: true,
          status: true,
          rejectionReason: true,
          uploadedAt: true,
          reviewedAt: true,
        },
      },
    },
  },
} satisfies Prisma.OrderInclude;

type OrderWithDocuments = Prisma.OrderGetPayload<{
  include: typeof orderInclude;
}>;

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  private getAccessFilter(
    user: DemoUser,
  ): Prisma.OrderWhereInput {
    if (user.role === 'APPROVER') {
      return {};
    }

    if (user.supplierId === null) {
      return { id: -1 };
    }

    return {
      supplierId: user.supplierId,
    };
  }

  private formatSummary(order: OrderWithDocuments) {
    return {
      id: order.id,
      number: order.number,
      supplier: {
        id: order.supplier.id,
        name: order.supplier.name,
      },
      countryCode: order.countryCode,
      modal: order.modal,
      orderedAt: order.orderedAt.toISOString().slice(0, 10),

      status: getOrderStatus(
        order.modal,
        order.countryCode,
        order.documents,
      ),
    };
  }

  async findAll(user: DemoUser) {
    const orders = await this.prisma.order.findMany({
      where: this.getAccessFilter(user),
      include: orderInclude,
      orderBy: {
        number: 'asc',
      },
    });

    return orders.map(
      (order) => this.formatSummary(order),
    );
  }

  async findOne(id: number, user: DemoUser) {
    const order = await this.prisma.order.findFirst({
      where: {
        id,
        ...this.getAccessFilter(user),
      },
      include: orderInclude,
    });

    if (!order) {
      throw new NotFoundException(
        'Pedido não encontrado.',
      );
    }

    const requiredTypes = getRequiredDocumentTypes(
      order.modal,
      order.countryCode,
    );

    return {
      ...this.formatSummary(order),

      documents: order.documents.map((document) => ({
        id: document.id,
        typeCode: document.typeCode,
        name: document.type.name,

        required: requiredTypes.includes(
          document.typeCode,
        ),

        status: getDocumentStatus(
          document.versions,
        ),

        versions: document.versions,
      })),
    };
  }
}
