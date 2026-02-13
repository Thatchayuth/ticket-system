import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    getSummary(startDate: string, endDate: string): Promise<{
        success: boolean;
        data: {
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
        };
    }>;
    getTechnicianPerformance(startDate: string, endDate: string): Promise<{
        success: boolean;
        data: {
            technicianId: number | null;
            technicianName: string;
            totalAssigned: number;
            resolved: number;
            resolutionRate: number;
        }[];
    }>;
}
