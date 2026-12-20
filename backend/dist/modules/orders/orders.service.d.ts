import { PrismaService } from '../../prisma/prisma.service.js';
import type { DemoUser } from '../auth/demo-auth.guard.js';
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private getAccessFilter;
    private formatSummary;
    findAll(user: DemoUser): Promise<{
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
    findOne(id: number, user: DemoUser): Promise<{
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
