import { PrismaService } from '../../prisma/prisma.service';
export declare class ReportsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getSummary(startDate: Date, endDate: Date): Promise<{
        summary: {
            totalTickets: number;
            resolvedTickets: number;
            pendingTickets: number;
            avgResolutionTime: number;
            resolutionRate: number;
        };
        byStatus: {
            status: string;
            count: number;
        }[];
        byPriority: {
            priority: string;
            count: number;
        }[];
        byCategory: {
            categoryId: number | null;
            categoryName: string;
            categoryColor: string;
            count: number;
        }[];
        dailyTrend: {
            date: Date;
            count: number;
        }[];
        dateRange: {
            start: Date;
            end: Date;
        };
    }>;
    getTechnicianPerformance(startDate: Date, endDate: Date): Promise<{
        technicianId: number | null;
        technicianName: string;
        totalAssigned: number;
        resolved: number;
        resolutionRate: number;
    }[]>;
}
