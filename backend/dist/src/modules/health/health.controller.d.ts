import { PrismaService } from '../../prisma/prisma.service';
export declare class HealthController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    check(): Promise<{
        status: string;
        timestamp: string;
        uptime: number;
        memory: {
            used: number;
            total: number;
            unit: string;
        };
        database: {
            status: string;
            latency: number;
            unit: string;
        };
        responseTime: number;
    }>;
    liveness(): {
        status: string;
        timestamp: string;
    };
    readiness(): Promise<{
        status: string;
        timestamp: string;
    }>;
}
