import type { TransportMode, DocumentTypeCode, DocumentStatus } from '../../generated/prisma/enums.js';
export declare function getRequiredDocumentTypes(modal: TransportMode, countryCode: string): DocumentTypeCode[];
export type CurrentDocumentStatus = DocumentStatus | 'PENDING';
export interface VersionSnapshot {
    version: number;
    status: DocumentStatus;
}
export declare function getDocumentStatus(versions: readonly VersionSnapshot[]): CurrentDocumentStatus;
export interface DocumentSnapshot {
    typeCode: DocumentTypeCode;
    versions: readonly VersionSnapshot[];
}
export declare function getOrderStatus(modal: TransportMode, countryCode: string, documents: readonly DocumentSnapshot[]): CurrentDocumentStatus;
