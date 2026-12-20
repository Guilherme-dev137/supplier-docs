import { OrdersService } from './orders.service.js';
import type { DemoRequest } from '../auth/demo-auth.guard.js';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    findAll(request: DemoRequest): Promise<{
        id: number;
        number: string;
        supplier: {
            id: number;
            name: string;
        };
        countryCode: string;
        modal: import("../../generated/prisma/enums.js").TransportMode;
        orderedAt: string;
        status: import("./order.rules.js").CurrentDocumentStatus;
    }[]>;
    findOne(id: number, request: DemoRequest): Promise<{
        documents: {
            id: number;
            typeCode: import("../../generated/prisma/enums.js").DocumentTypeCode;
            name: string;
            required: boolean;
            status: import("./order.rules.js").CurrentDocumentStatus;
            versions: {
                id: number;
                version: number;
                originalName: string;
                status: import("../../generated/prisma/enums.js").DocumentStatus;
                rejectionReason: string | null;
                uploadedAt: Date;
                reviewedAt: Date | null;
            }[];
        }[];
        id: number;
        number: string;
        supplier: {
            id: number;
            name: string;
        };
        countryCode: string;
        modal: import("../../generated/prisma/enums.js").TransportMode;
        orderedAt: string;
        status: import("./order.rules.js").CurrentDocumentStatus;
    }>;
}
