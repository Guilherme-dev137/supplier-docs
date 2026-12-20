
import 'dotenv/config';

import { PrismaPg } from '@prisma/adapter-pg';

import {
  PrismaClient,
  UserRole,
  TransportMode,
  DocumentTypeCode,
} from '../src/generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL não configurada.');
}

const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando seed do banco de dados...');

  // 1. Tipos de documentos

  const documentTypes = [
    {
      code: DocumentTypeCode.INVOICE,
      name: 'Invoice',
    },
    {
      code: DocumentTypeCode.PACKING_LIST,
      name: 'Packing List',
    },
    {
      code: DocumentTypeCode.BL,
      name: 'Bill of Lading',
    },
    {
      code: DocumentTypeCode.AWB,
      name: 'Air Waybill',
    },
    {
      code: DocumentTypeCode.CO,
      name: 'Certificado de Origem',
    },
  ];

  for (const type of documentTypes) {
    await prisma.documentType.upsert({
      where: { code: type.code },
      update: { name: type.name },
      create: type,
    });
  }

  console.log('Tipos de documentos cadastrados.');

  // 2. Fornecedores

  const supplierNames = [
    'Fornecedor Exemplo Ltd.',
    'Global Parts Ltd.',
    'Sul Componentes Ltd.',
  ];

  const suppliers = [];

  for (const name of supplierNames) {
    const existing = await prisma.supplier.findFirst({
      where: { name },
    });

    const supplier =
      existing ??
      (await prisma.supplier.create({
        data: { name },
      }));

    suppliers.push(supplier);
  }

  console.log('Fornecedores cadastrados.');

  // 3. Usuários dos fornecedores

  const supplierUsers = [
    {
      name: 'Fornecedor Exemplo',
      email: 'fornecedor1@example.test',
      supplierId: suppliers[0].id,
    },
    {
      name: 'Fornecedor Global Parts',
      email: 'fornecedor2@example.test',
      supplierId: suppliers[1].id,
    },
    {
      name: 'Fornecedor Sul Componentes',
      email: 'fornecedor3@example.test',
      supplierId: suppliers[2].id,
    },
  ];

  for (const user of supplierUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        ...user,
        role: UserRole.SUPPLIER,
      },
    });
  }

  // 4. Usuário aprovador

  await prisma.user.upsert({
    where: {
      email: 'aprovador@example.test',
    },
    update: {},
    create: {
      name: 'Aprovador Moura',
      email: 'aprovador@example.test',
      role: UserRole.APPROVER,
    },
  });

  console.log('Usuários cadastrados.');

  // 5. Pedidos de compra

  const orders = [
    {
      number: '4500012589',
      supplierId: suppliers[0].id,
      countryCode: 'AR',
      modal: TransportMode.MARITIME,
      orderedAt: new Date('2026-11-10'),
    },
    {
      number: '4500012590',
      supplierId: suppliers[1].id,
      countryCode: 'US',
      modal: TransportMode.AIR,
      orderedAt: new Date('2026-11-11'),
    },
    {
      number: '4500012591',
      supplierId: suppliers[2].id,
      countryCode: 'BR',
      modal: TransportMode.ROAD,
      orderedAt: new Date('2026-11-12'),
    },
    {
      number: '4500012592',
      supplierId: suppliers[1].id,
      countryCode: 'DE',
      modal: TransportMode.MARITIME,
      orderedAt: new Date('2026-11-13'),
    },
    {
      number: '4500012593',
      supplierId: suppliers[0].id,
      countryCode: 'CL',
      modal: TransportMode.AIR,
      orderedAt: new Date('2026-11-14'),
    },
    {
      number: '4500012594',
      supplierId: suppliers[2].id,
      countryCode: 'US',
      modal: TransportMode.ROAD,
      orderedAt: new Date('2026-11-15'),
    },
  ];

  for (const data of orders) {
    const order = await prisma.order.upsert({
      where: { number: data.number },
      update: {},
      create: data,
    });

    // Criar os cinco tipos de documentos de cada pedido

    await prisma.document.createMany({
      data: documentTypes.map((type) => ({
        orderId: order.id,
        typeCode: type.code,
      })),
      skipDuplicates: true,
    });
  }

  console.log('Pedidos e documentos cadastrados.');
  console.log('Seed executado com sucesso!');
}

main()
  .catch((error) => {
    console.error('Erro ao executar o seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
