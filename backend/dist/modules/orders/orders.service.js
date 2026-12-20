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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../prisma/prisma.service.js");
const order_rules_js_1 = require("./order.rules.js");
const orderInclude = {
    supplier: true,
    documents: {
        include: {
            type: true,
            versions: {
                orderBy: {
                    version: 'desc',
                },
                select: {
                    id: true,
                    version: true,
                    originalName: true,
                    status: true,
                    rejectionReason: true,
                    uploadedAt: true,
                    reviewedAt: true,
                },
            },
        },
    },
};
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    getAccessFilter(user) {
        if (user.role === 'APPROVER') {
            return {};
        }
        if (user.supplierId === null) {
            return { id: -1 };
        }
        return {
            supplierId: user.supplierId,
        };
    }
    formatSummary(order) {
        return {
            id: order.id,
            number: order.number,
            supplier: {
                id: order.supplier.id,
                name: order.supplier.name,
            },
            countryCode: order.countryCode,
            modal: order.modal,
            orderedAt: order.orderedAt.toISOString().slice(0, 10),
            status: (0, order_rules_js_1.getOrderStatus)(order.modal, order.countryCode, order.documents),
        };
    }
    async findAll(user) {
        const orders = await this.prisma.order.findMany({
            where: this.getAccessFilter(user),
            include: orderInclude,
            orderBy: {
                number: 'asc',
            },
        });
        return orders.map((order) => this.formatSummary(order));
    }
    async findOne(id, user) {
        const order = await this.prisma.order.findFirst({
            where: {
                id,
                ...this.getAccessFilter(user),
            },
            include: orderInclude,
        });
        if (!order) {
            throw new common_1.NotFoundException('Pedido não encontrado.');
        }
        const requiredTypes = (0, order_rules_js_1.getRequiredDocumentTypes)(order.modal, order.countryCode);
        return {
            ...this.formatSummary(order),
            documents: order.documents.map((document) => ({
                id: document.id,
                typeCode: document.typeCode,
                name: document.type.name,
                required: requiredTypes.includes(document.typeCode),
                status: (0, order_rules_js_1.getDocumentStatus)(document.versions),
                versions: document.versions,
            })),
        };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map