import { PrismaService } from '../../prisma/prisma.service.js';
export declare class DemoUsersController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: number;
        name: string;
        role: import("../../generated/prisma/enums.js").UserRole;
        supplier: {
            id: number;
            name: string;
        } | null;
    }[]>;
}
