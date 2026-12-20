

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  getRequiredDocumentTypes,
  getDocumentStatus,
  getOrderStatus,
} from '../src/modules/orders/order.rules.js';


// Testes de obrigatoriedade

test('Marítimo com origem na Argentina exige BL e CO', () => {
  const result = getRequiredDocumentTypes(
    'MARITIME',
    'AR',
  );

  assert.deepEqual(result, [
    'INVOICE',
    'PACKING_LIST',
    'BL',
    'CO',
  ]);
});

test('Aéreo com origem nos Estados Unidos exige AWB', () => {
  assert.deepEqual(
    getRequiredDocumentTypes('AIR', 'US'),
    ['INVOICE', 'PACKING_LIST', 'AWB'],
  );
});

test('Rodoviário com origem no Brasil exige CO', () => {
  assert.deepEqual(
    getRequiredDocumentTypes('ROAD', 'BR'),
    ['INVOICE', 'PACKING_LIST', 'CO'],
  );
});

test('Marítimo fora da América do Sul não exige CO', () => {
  assert.deepEqual(
    getRequiredDocumentTypes('MARITIME', 'DE'),
    ['INVOICE', 'PACKING_LIST', 'BL'],
  );
});

test('Aéreo com origem no Chile exige AWB e CO', () => {
  assert.deepEqual(
    getRequiredDocumentTypes('AIR', 'CL'),
    ['INVOICE', 'PACKING_LIST', 'AWB', 'CO'],
  );
});

test('Rodoviário fora da América do Sul exige somente os documentos básicos', () => {
  assert.deepEqual(
    getRequiredDocumentTypes('ROAD', 'US'),
    ['INVOICE', 'PACKING_LIST'],
  );
});

// Testes da situação do documento

test('Documento sem versões está pendente', () => {
  assert.equal(getDocumentStatus([]), 'PENDING');
});

test('Reenvio considera a versão mais recente', () => {
  assert.equal(
    getDocumentStatus([
      { version: 2, status: 'UNDER_REVIEW' },
      { version: 1, status: 'REJECTED' },
    ]),
    'UNDER_REVIEW',
  );
});

// Testes da situação geral do pedido

test('Pedido sem documentos enviados está pendente', () => {
  assert.equal(
    getOrderStatus('ROAD', 'US', []),
    'PENDING',
  );
});

test('Pedido com documento obrigatório rejeitado está rejeitado', () => {
  const result = getOrderStatus('ROAD', 'US', [
    {
      typeCode: 'INVOICE',
      versions: [
        { version: 1, status: 'REJECTED' },
      ],
    },
  ]);

  assert.equal(result, 'REJECTED');
});

test('Pedido com documento obrigatório em análise está em análise', () => {
  const result = getOrderStatus('ROAD', 'US', [
    {
      typeCode: 'INVOICE',
      versions: [
        { version: 1, status: 'APPROVED' },
      ],
    },
    {
      typeCode: 'PACKING_LIST',
      versions: [
        { version: 1, status: 'UNDER_REVIEW' },
      ],
    },
  ]);

  assert.equal(result, 'UNDER_REVIEW');
});

test('Documento opcional rejeitado não impede aprovação', () => {
  const result = getOrderStatus('ROAD', 'US', [
    {
      typeCode: 'INVOICE',
      versions: [
        { version: 1, status: 'APPROVED' },
      ],
    },
    {
      typeCode: 'PACKING_LIST',
      versions: [
        { version: 1, status: 'APPROVED' },
      ],
    },
    {
      typeCode: 'AWB',
      versions: [
        { version: 1, status: 'REJECTED' },
      ],
    },
  ]);

  assert.equal(result, 'APPROVED');
});
