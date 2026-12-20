import { PrismaService } from '../../prisma/prisma.service.js';
import type { DemoUser } from '../auth/demo-auth.guard.js';
export declare class DocumentsService {
    private readonly prisma;
    private readonly uploadDir;
    constructor(prisma: PrismaService);
    private getAccessFilter;
    private validatePdf;
    upload(documentId: number, file: Express.Multer.File, user: DemoUser): Promise<{
        id: number;
        documentId: number;
        version: number;
        originalName: string;
        mimeType: string;
        fileSizeBytes: number;
        status: import("../../generated/prisma/enums.js").DocumentStatus;
        rejectionReason: string | null;
        uploadedById: number;
        uploadedAt: Date;
        reviewedById: number | null;
        reviewedAt: Date | null;
    }>;
    findVersions(documentId: number, user: DemoUser): Promise<{
        id: number;
        documentId: number;
        version: number;
        originalName: string;
        mimeType: string;
        fileSizeBytes: number;
        status: import("../../generated/prisma/enums.js").DocumentStatus;
        rejectionReason: string | null;
        uploadedById: number;
        uploadedAt: Date;
        reviewedById: number | null;
        reviewedAt: Date | null;
    }[]>;
    getFile(versionId: number, user: DemoUser): Promise<NonSharedBuffer>;
    review(versionId: number, body: unknown, user: DemoUser): Promise<{
        id: number;
        documentId: number;
        version: number;
        originalName: string;
        mimeType: string;
        fileSizeBytes: number;
        status: import("../../generated/prisma/enums.js").DocumentStatus;
        rejectionReason: string | null;
        uploadedById: number;
        uploadedAt: Date;
        reviewedById: number | null;
        reviewedAt: Date | null;
    }>;
}
