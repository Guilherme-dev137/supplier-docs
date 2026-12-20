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
exports.DemoAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../prisma/prisma.service.js");
let DemoAuthGuard = class DemoAuthGuard {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async canActivate(context) {
        const request = context
            .switchToHttp()
            .getRequest();
        const header = request.headers['x-demo-user-id'];
        if (typeof header !== 'string' ||
            !/^[1-9]\d*$/.test(header)) {
            throw new common_1.UnauthorizedException('Informe um usuário de demonstração válido.');
        }
        const userId = Number(header);
        if (!Number.isSafeInteger(userId) || userId > 2147483647) {
            throw new common_1.UnauthorizedException('Identificador inválido.');
        }
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                role: true,
                supplierId: true,
            },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Usuário não encontrado.');
        }
        if (user.role === 'SUPPLIER' &&
            user.supplierId === null) {
            throw new common_1.ForbiddenException('Usuário sem fornecedor vinculado.');
        }
        request.demoUser = user;
        return true;
    }
};
exports.DemoAuthGuard = DemoAuthGuard;
exports.DemoAuthGuard = DemoAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], DemoAuthGuard);
//# sourceMappingURL=demo-auth.guard.js.map