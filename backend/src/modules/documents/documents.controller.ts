import type { Express } from 'express';
import {
    Controller,
    Get,
    Post,
    Param,
    ParseIntPipe,
    Req,
    UploadedFile,
    UseInterceptors,
    UseGuards,
    StreamableFile,
    Header,
    Patch,
    Body
} from '@nestjs/common';


import {
    ApiTags,
    ApiSecurity,
    ApiOperation,
    ApiConsumes,
    ApiBody,
    ApiProduces,
    ApiOkResponse,
} from '@nestjs/swagger';


import { FileInterceptor } from '@nestjs/platform-express';

import { DocumentsService } from './documents.service.js';

import { DemoAuthGuard } from '../auth/demo-auth.guard.js';

import type {
    DemoRequest,
} from '../auth/demo-auth.guard.js';

@ApiTags('Documentos')
@ApiSecurity('demo-user')
@Controller()
@UseGuards(DemoAuthGuard)
export class DocumentsController {
    constructor(
        private readonly documentsService: DocumentsService,
    ) { }

    @ApiOperation({
        summary: 'Enviar ou reenviar um documento PDF',
    })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            required: ['file'],
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    })

    @Post('documents/:id/versions')
    @UseInterceptors(
        FileInterceptor('file', {
            limits: {
                fileSize: 10 * 1024 * 1024,
                files: 1,
            },
        }),
    )
    upload(
        @Param('id', ParseIntPipe) id: number,
        @UploadedFile() file: Express.Multer.File,
        @Req() request: DemoRequest,
    ) {
        return this.documentsService.upload(
            id,
            file,
            request.demoUser,
        );
    }

    @Get('documents/:id/versions')
    @ApiOperation({
        summary: 'Consultar histórico de versões',
    })
    findVersions(
        @Param('id', ParseIntPipe) id: number,
        @Req() request: DemoRequest,
    ) {
        return this.documentsService.findVersions(
            id,
            request.demoUser,
        );
    }

    @Get('versions/:id/file')
    @Header('Cache-Control', 'private, no-store')
    @Header('X-Content-Type-Options', 'nosniff')

    @ApiOperation({
        summary: 'Visualizar PDF de uma versão',
    })
    @ApiProduces('application/pdf')
    @ApiOkResponse({
        description: 'Conteúdo do arquivo PDF.',
        schema: {
            type: 'string',
            format: 'binary',
        },
    })

    async getFile(
        @Param('id', ParseIntPipe) id: number,
        @Req() request: DemoRequest,
    ) {
        const buffer = await this.documentsService.getFile(
            id,
            request.demoUser,
        );

        return new StreamableFile(buffer, {
            type: 'application/pdf',
            disposition: `inline; filename="document-${id}.pdf"`,
        });
    }


    @Patch('versions/:id/review')

    @ApiOperation({
        summary: 'Aprovar ou rejeitar uma versão',
    })
    @ApiBody({
        schema: {
            type: 'object',
            required: ['status'],
            properties: {
                status: {
                    type: 'string',
                    enum: ['APPROVED', 'REJECTED'],
                },
                rejectionReason: {
                    type: 'string',
                    maxLength: 500,
                    description:
                        'Obrigatório quando o status for REJECTED.',
                },
            },
        },
    })

    review(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: unknown,
        @Req() request: DemoRequest,
    ) {
        return this.documentsService.review(
            id,
            body,
            request.demoUser,
        );
    }

}
