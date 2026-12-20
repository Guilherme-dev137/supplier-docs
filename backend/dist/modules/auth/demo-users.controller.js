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
exports.DemoUsersController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../prisma/prisma.service.js");
const swagger_1 = require("@nestjs/swagger");
let DemoUsersController = class DemoUsersController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                name: true,
                role: true,
                supplier: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: {
                id: 'asc',
            },
        });
    }
};
exports.DemoUsersController = DemoUsersController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar perfis de demonstração',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoUsersController.prototype, "findAll", null);
exports.DemoUsersController = DemoUsersController = __decorate([
    (0, swagger_1.ApiTags)('Usuários de demonstração'),
    (0, common_1.Controller)('demo/users'),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], DemoUsersController);
//# sourceMappingURL=demo-users.controller.js.map