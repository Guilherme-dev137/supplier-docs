
export type OrderStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED';

export type TransportMode =
  | 'MARITIME'
  | 'AIR'
  | 'ROAD';

export type UserRole =
  | 'SUPPLIER'
  | 'APPROVER';

export interface Supplier {
  id: number;
  name: string;
}

export interface DemoUser {
  id: number;
  name: string;
  role: UserRole;
  supplier: Supplier | null;
}

export interface Order {
  id: number;
  number: string;
  supplier: Supplier;
  countryCode: string;
  modal: TransportMode;
  orderedAt: string;
  status: OrderStatus;
}


export type DocumentTypeCode =
  | 'INVOICE'
  | 'PACKING_LIST'
  | 'BL'
  | 'AWB'
  | 'CO';

export interface DocumentVersion {
  id: number;
  version: number;
  originalName: string;
  status: Exclude<OrderStatus, 'PENDING'>;
  rejectionReason: string | null;
  uploadedAt: string;
  reviewedAt: string | null;
}

export interface OrderDocument {
  id: number;
  typeCode: DocumentTypeCode;
  name: string;
  required: boolean;
  status: OrderStatus;
  versions: DocumentVersion[];
}

export interface OrderDetail extends Order {
  documents: OrderDocument[];
}

