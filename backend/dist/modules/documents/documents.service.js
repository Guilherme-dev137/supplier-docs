"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const node_crypto_1 = require("node:crypto");
const client_js_1 = require("../../generated/prisma/client.js");
const prisma_service_js_1 = require("../../prisma/prisma.service.js");
const versionSelect = {
    id: true,
    documentId: true,
    version: true,
    originalName: true,
    mimeType: true,
    fileSizeBytes: true,
    status: true,
    rejectionReason: true,
    uploadedAt: true,
    reviewedAt: true,
    uploadedById: true,
    reviewedById: true,
};
let DocumentsService = class DocumentsService {
    prisma;
    uploadDir = (0, node_path_1.resolve)(process.env.UPLOAD_DIR ?? 'uploads');
    constructor(prisma) {
        this.prisma = prisma;
    }
    getAccessFilter(user) {
        if (user.role === 'APPROVER') {
            return {};
        }
        if (user.supplierId === null) {
            throw new common_1.ForbiddenException('Fornecedor inválido.');
        }
        return {
            order: {
                supplierId: user.supplierId,
            },
        };
    }
    validatePdf(file) {
        if (!file || !file.buffer) {
            throw new common_1.BadRequestException('Nenhum arquivo foi enviado.');
        }
        if (file.mimetype !== 'application/pdf' ||
            !file.originalname.toLowerCase().endsWith('.pdf')) {
            throw new common_1.BadRequestException('Somente arquivos PDF são permitidos.');
        }
        const signature = file.buffer
            .subarray(0, 5)
            .toString('ascii');
        if (signature !== '%PDF-') {
            throw new common_1.BadRequestException('O conteúdo do arquivo não corresponde a um PDF.');
        }
        if (file.buffer.length > 10 * 1024 * 1024) {
            throw new common_1.BadRequestException('O arquivo deve possuir no máximo 10 MB.');
        }
    }
    async upload(documentId, file, user) {
        if (user.role !== 'SUPPLIER') {
            throw new common_1.ForbiddenException('Somente fornecedores podem enviar documentos.');
        }
        this.validatePdf(file);
        const storageKey = `${(0, node_crypto_1.randomUUID)()}.pdf`;
        const filePath = (0, node_path_1.resolve)(this.uploadDir, storageKey);
        let fileSaved = false;
        try {
            return await this.prisma.$transaction(async (tx) => {
                const document = await tx.document.findFirst({
                    where: {
                        id: documentId,
                        ...this.getAccessFilter(user),
                    },
                    include: {
                        versions: {
                            orderBy: {
                                version: 'desc',
                            },
                            take: 1,
                        },
                    },
                });
                if (!document) {
                    throw new common_1.NotFoundException('Documento não encontrado.');
                }
                const latest = document.versions[0];
                if (latest &&
                    latest.status !== 'REJECTED') {
                    throw new common_1.ConflictException('Somente documentos pendentes ou rejeitados podem receber um novo envio.');
                }
                const nextVersion = (latest?.version ?? 0) + 1;
                await (0, promises_1.mkdir)(this.uploadDir, {
                    recursive: true,
                });
                await (0, promises_1.writeFile)(filePath, file.buffer, {
                    flag: 'wx',
                });
                fileSaved = true;
                const originalName = (0, node_path_1.basename)(file.originalname.replace(/\\/g, '/')).slice(0, 255);
                return tx.documentVersion.create({
                    data: {
                        documentId,
                        version: nextVersion,
                        originalName,
                        storageKey,
                        mimeType: 'application/pdf',
                        fileSizeBytes: file.buffer.length,
                        status: 'UNDER_REVIEW',
                        uploadedById: user.id,
                    },
                    select: versionSelect,
                });
            }, {
                isolationLevel: client_js_1.Prisma.TransactionIsolationLevel.Serializable,
            });
        }
        catch (error) {
            if (fileSaved) {
                await (0, promises_1.unlink)(filePath).catch(() => undefined);
            }
            if (error instanceof client_js_1.Prisma.PrismaClientKnownRequestError &&
                ['P2002', 'P2034'].includes(error.code)) {
                throw new common_1.ConflictException('Outro envio foi processado. Atualize o documento e tente novamente.');
            }
            throw error;
        }
    }
    async findVersions(documentId, user) {
        const document = await this.prisma.document.findFirst({
            where: {
                id: documentId,
                ...this.getAccessFilter(user),
            },
            select: {
                versions: {
                    orderBy: {
                        version: 'desc',
                    },
                    select: versionSelect,
                },
            },
        });
        if (!document) {
            throw new common_1.NotFoundException('Documento não encontrado.');
        }
        return document.versions;
    }
    async getFile(versionId, user) {
        const version = await this.prisma.documentVersion.findFirst({
            where: {
                id: versionId,
                document: this.getAccessFilter(user),
            },
        });
        if (!version) {
            throw new common_1.NotFoundException('Versão não encontrada.');
        }
        if (!/^[a-f0-9-]{36}\.pdf$/i.test(version.storageKey)) {
            throw new common_1.NotFoundException('Arquivo inválido.');
        }
        try {
            return await (0, promises_1.readFile)((0, node_path_1.resolve)(this.uploadDir, version.storageKey));
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                throw new common_1.NotFoundException('Arquivo não encontrado.');
            }
            throw error;
        }
    }
    async review(versionId, body, user) {
        if (user.role !== 'APPROVER') {
            throw new common_1.ForbiddenException('Somente aprovadores podem analisar documentos.');
        }
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            throw new common_1.BadRequestException('Informe uma decisão válida.');
        }
        const payload = body;
        const status = payload.status;
        if (status !== 'APPROVED' && status !== 'REJECTED') {
            throw new common_1.BadRequestException('A decisão deve ser APPROVED ou REJECTED.');
        }
        let rejectionReason = null;
        if (status === 'REJECTED') {
            if (typeof payload.rejectionReason !== 'string' ||
                !payload.rejectionReason.trim()) {
                throw new common_1.BadRequestException('O motivo da rejeição é obrigatório.');
            }
            rejectionReason = payload.rejectionReason.trim();
            if (rejectionReason.length > 500) {
                throw new common_1.BadRequestException('O motivo deve possuir no máximo 500 caracteres.');
            }
        }
        const current = await this.prisma.documentVersion.findUnique({
            where: {
                id: versionId,
            },
            select: {
                id: true,
                version: true,
                status: true,
            },
        });
        if (!current) {
            throw new common_1.NotFoundException('Versão do documento não encontrada.');
        }
        const result = await this.prisma.documentVersion.updateMany({
            where: {
                id: versionId,
                status: 'UNDER_REVIEW',
                document: {
                    versions: {
                        none: {
                            version: {
                                gt: current.version,
                            },
                        },
                    },
                },
            },
            data: {
                status,
                rejectionReason,
                reviewedById: user.id,
                reviewedAt: new Date(),
            },
        });
        if (result.count === 0) {
            throw new common_1.ConflictException('Esta versão não está mais disponível para análise.');
        }
        return this.prisma.documentVersion.findUniqueOrThrow({
            where: {
                id: versionId,
            },
            select: versionSelect,
        });
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map