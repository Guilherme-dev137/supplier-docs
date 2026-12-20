import { StreamableFile } from '@nestjs/common';
import { DocumentsService } from './documents.service.js';
import type { DemoRequest } from '../auth/demo-auth.guard.js';
export declare class DocumentsController {
    private readonly documentsService;
    constructor(documentsService: DocumentsService);
    upload(id: number, file: Express.Multer.File, request: DemoRequest): Promise<{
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
    findVersions(id: number, request: DemoRequest): Promise<{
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
    getFile(id: number, request: DemoRequest): Promise<StreamableFile>;
    review(id: number, body: unknown, request: DemoRequest): Promise<{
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
