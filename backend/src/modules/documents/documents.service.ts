import type { Express } from 'express';
import {
    Injectable,
    BadRequestException,
    ForbiddenException,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { mkdir, writeFile, readFile, unlink } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { randomUUID } from 'node:crypto';

import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../../prisma/prisma.service.js';

import type { DemoUser } from '../auth/demo-auth.guard.js';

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
} satisfies Prisma.DocumentVersionSelect;

@Injectable()
export class DocumentsService {
    private readonly uploadDir = resolve(
        process.env.UPLOAD_DIR ?? 'uploads',
    );

    constructor(
        private readonly prisma: PrismaService,
    ) { }

    // Define os documentos que o usuário pode acessar

    private getAccessFilter(
        user: DemoUser,
    ): Prisma.DocumentWhereInput {
        if (user.role === 'APPROVER') {
            return {};
        }

        if (user.supplierId === null) {
            throw new ForbiddenException('Fornecedor inválido.');
        }

        return {
            order: {
                supplierId: user.supplierId,
            },
        };
    }

    // Realiza as validações básicas do PDF

    private validatePdf(file?: Express.Multer.File) {
        if (!file || !file.buffer) {
            throw new BadRequestException(
                'Nenhum arquivo foi enviado.',
            );
        }

        if (
            file.mimetype !== 'application/pdf' ||
            !file.originalname.toLowerCase().endsWith('.pdf')
        ) {
            throw new BadRequestException(
                'Somente arquivos PDF são permitidos.',
            );
        }

        const signature = file.buffer
            .subarray(0, 5)
            .toString('ascii');

        if (signature !== '%PDF-') {
            throw new BadRequestException(
                'O conteúdo do arquivo não corresponde a um PDF.',
            );
        }

        if (file.buffer.length > 10 * 1024 * 1024) {
            throw new BadRequestException(
                'O arquivo deve possuir no máximo 10 MB.',
            );
        }
    }

    // Enviar ou reenviar um documento

    async upload(
        documentId: number,
        file: Express.Multer.File,
        user: DemoUser,
    ) {
        if (user.role !== 'SUPPLIER') {
            throw new ForbiddenException(
                'Somente fornecedores podem enviar documentos.',
            );
        }

        this.validatePdf(file);

        const storageKey = `${randomUUID()}.pdf`;

        const filePath = resolve(
            this.uploadDir,
            storageKey,
        );

        let fileSaved = false;

        try {
            return await this.prisma.$transaction(
                async (tx) => {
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
                        throw new NotFoundException(
                            'Documento não encontrado.',
                        );
                    }

                    const latest = document.versions[0];

                    if (
                        latest &&
                        latest.status !== 'REJECTED'
                    ) {
                        throw new ConflictException(
                            'Somente documentos pendentes ou rejeitados podem receber um novo envio.',
                        );
                    }

                    const nextVersion = (latest?.version ?? 0) + 1;

                    await mkdir(this.uploadDir, {
                        recursive: true,
                    });

                    await writeFile(filePath, file.buffer, {
                        flag: 'wx',
                    });

                    fileSaved = true;

                    const originalName = basename(
                        file.originalname.replace(/\\/g, '/'),
                    ).slice(0, 255);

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
                },
                {
                    isolationLevel:
                        Prisma.TransactionIsolationLevel.Serializable,
                },
            );
        } catch (error) {
            if (fileSaved) {
                await unlink(filePath).catch(() => undefined);
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                ['P2002', 'P2034'].includes(error.code)
            ) {
                throw new ConflictException(
                    'Outro envio foi processado. Atualize o documento e tente novamente.',
                );
            }

            throw error;
        }
    }

    // Consultar histórico de versões

    async findVersions(
        documentId: number,
        user: DemoUser,
    ) {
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
            throw new NotFoundException(
                'Documento não encontrado.',
            );
        }

        return document.versions;
    }

    // Recuperar o conteúdo de um PDF

    async getFile(
        versionId: number,
        user: DemoUser,
    ) {
        const version =
            await this.prisma.documentVersion.findFirst({
                where: {
                    id: versionId,
                    document: this.getAccessFilter(user),
                },
            });

        if (!version) {
            throw new NotFoundException(
                'Versão não encontrada.',
            );
        }

        if (!/^[a-f0-9-]{36}\.pdf$/i.test(version.storageKey)) {
            throw new NotFoundException(
                'Arquivo inválido.',
            );
        }

        try {
            return await readFile(
                resolve(this.uploadDir, version.storageKey),
            );
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
                throw new NotFoundException(
                    'Arquivo não encontrado.',
                );
            }

            throw error;
        }
    }


    async review(
        versionId: number,
        body: unknown,
        user: DemoUser,
    ) {
        // 1. Verificar a permissão do usuário

        if (user.role !== 'APPROVER') {
            throw new ForbiddenException(
                'Somente aprovadores podem analisar documentos.',
            );
        }

        // 2. Validar os dados recebidos

        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            throw new BadRequestException(
                'Informe uma decisão válida.',
            );
        }

        const payload = body as {
            status?: unknown;
            rejectionReason?: unknown;
        };

        const status = payload.status;

        if (status !== 'APPROVED' && status !== 'REJECTED') {
            throw new BadRequestException(
                'A decisão deve ser APPROVED ou REJECTED.',
            );
        }

        // 3. Validar o motivo da rejeição

        let rejectionReason: string | null = null;

        if (status === 'REJECTED') {
            if (
                typeof payload.rejectionReason !== 'string' ||
                !payload.rejectionReason.trim()
            ) {
                throw new BadRequestException(
                    'O motivo da rejeição é obrigatório.',
                );
            }

            rejectionReason = payload.rejectionReason.trim();

            if (rejectionReason.length > 500) {
                throw new BadRequestException(
                    'O motivo deve possuir no máximo 500 caracteres.',
                );
            }
        }

        // 4. Localizar a versão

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
            throw new NotFoundException(
                'Versão do documento não encontrada.',
            );
        }

        // 5. Atualizar somente uma versão válida para análise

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
            throw new ConflictException(
                'Esta versão não está mais disponível para análise.',
            );
        }

        // 6. Retornar a versão analisada

        return this.prisma.documentVersion.findUniqueOrThrow({
            where: {
                id: versionId,
            },
            select: versionSelect,
        });
    }

}
