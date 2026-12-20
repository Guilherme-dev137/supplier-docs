
import type {
  TransportMode,
  DocumentTypeCode,
  DocumentStatus,
} from '../../generated/prisma/enums.js';

const SOUTH_AMERICAN_COUNTRIES = new Set([
  'AR', // Argentina
  'BO', // Bolívia
  'BR', // Brasil
  'CL', // Chile
  'CO', // Colômbia
  'EC', // Equador
  'GY', // Guiana
  'PY', // Paraguai
  'PE', // Peru
  'SR', // Suriname
  'UY', // Uruguai
  'VE', // Venezuela
]);

export function getRequiredDocumentTypes(
  modal: TransportMode,
  countryCode: string,
): DocumentTypeCode[] {
  const required: DocumentTypeCode[] = [
    'INVOICE',
    'PACKING_LIST',
  ];

  if (modal === 'MARITIME') {
    required.push('BL');
  }

  if (modal === 'AIR') {
    required.push('AWB');
  }

  const normalizedCountry = countryCode.trim().toUpperCase();

  if (SOUTH_AMERICAN_COUNTRIES.has(normalizedCountry)) {
    required.push('CO');
  }

  return required;
}


export type CurrentDocumentStatus =
  DocumentStatus | 'PENDING';

export interface VersionSnapshot {
  version: number;
  status: DocumentStatus;
}

export function getDocumentStatus(
  versions: readonly VersionSnapshot[],
): CurrentDocumentStatus {
  let latest: VersionSnapshot | undefined;

  for (const version of versions) {
    if (!latest || version.version > latest.version) {
      latest = version;
    }
  }

  return latest?.status ?? 'PENDING';
}


export interface DocumentSnapshot {
  typeCode: DocumentTypeCode;
  versions: readonly VersionSnapshot[];
}

export function getOrderStatus(
  modal: TransportMode,
  countryCode: string,
  documents: readonly DocumentSnapshot[],
): CurrentDocumentStatus {
  const requiredTypes = getRequiredDocumentTypes(
    modal,
    countryCode,
  );

  const documentsByType = new Map(
    documents.map((document) => [
      document.typeCode,
      document,
    ]),
  );

  const statuses = requiredTypes.map((typeCode) => {
    const document = documentsByType.get(typeCode);

    return getDocumentStatus(document?.versions ?? []);
  });

  if (statuses.includes('REJECTED')) {
    return 'REJECTED';
  }

  if (statuses.includes('PENDING')) {
    return 'PENDING';
  }

  if (statuses.includes('UNDER_REVIEW')) {
    return 'UNDER_REVIEW';
  }

  return 'APPROVED';
}

