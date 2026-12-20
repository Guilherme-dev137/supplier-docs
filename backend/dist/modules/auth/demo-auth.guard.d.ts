import type { CanActivate, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import { PrismaService } from '../../prisma/prisma.service.js';
export interface DemoUser {
    id: number;
    name: string;
    role: 'SUPPLIER' | 'APPROVER';
    supplierId: number | null;
}
export type DemoRequest = Request & {
    demoUser: DemoUser;
};
export declare class DemoAuthGuard implements CanActivate {
    private readonly prisma;
    constructor(prisma: PrismaService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
