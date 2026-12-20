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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const platform_express_1 = require("@nestjs/platform-express");
const documents_service_js_1 = require("./documents.service.js");
const demo_auth_guard_js_1 = require("../auth/demo-auth.guard.js");
let DocumentsController = class DocumentsController {
    documentsService;
    constructor(documentsService) {
        this.documentsService = documentsService;
    }
    upload(id, file, request) {
        return this.documentsService.upload(id, file, request.demoUser);
    }
    findVersions(id, request) {
        return this.documentsService.findVersions(id, request.demoUser);
    }
    async getFile(id, request) {
        const buffer = await this.documentsService.getFile(id, request.demoUser);
        return new common_1.StreamableFile(buffer, {
            type: 'application/pdf',
            disposition: `inline; filename="document-${id}.pdf"`,
        });
    }
    review(id, body, request) {
        return this.documentsService.review(id, body, request.demoUser);
    }
};
exports.DocumentsController = DocumentsController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Enviar ou reenviar um documento PDF',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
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
    }),
    (0, common_1.Post)('documents/:id/versions'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: {
            fileSize: 10 * 1024 * 1024,
            files: 1,
        },
    })),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)('documents/:id/versions'),
    (0, swagger_1.ApiOperation)({
        summary: 'Consultar histórico de versões',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "findVersions", null);
__decorate([
    (0, common_1.Get)('versions/:id/file'),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    (0, common_1.Header)('X-Content-Type-Options', 'nosniff'),
    (0, swagger_1.ApiOperation)({
        summary: 'Visualizar PDF de uma versão',
    }),
    (0, swagger_1.ApiProduces)('application/pdf'),
    (0, swagger_1.ApiOkResponse)({
        description: 'Conteúdo do arquivo PDF.',
        schema: {
            type: 'string',
            format: 'binary',
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "getFile", null);
__decorate([
    (0, common_1.Patch)('versions/:id/review'),
    (0, swagger_1.ApiOperation)({
        summary: 'Aprovar ou rejeitar uma versão',
    }),
    (0, swagger_1.ApiBody)({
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
                    description: 'Obrigatório quando o status for REJECTED.',
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "review", null);
exports.DocumentsController = DocumentsController = __decorate([
    (0, swagger_1.ApiTags)('Documentos'),
    (0, swagger_1.ApiSecurity)('demo-user'),
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(demo_auth_guard_js_1.DemoAuthGuard),
    __metadata("design:paramtypes", [documents_service_js_1.DocumentsService])
], DocumentsController);
//# sourceMappingURL=documents.controller.js.map