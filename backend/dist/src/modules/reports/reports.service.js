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
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ReportsService = class ReportsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(startDate, endDate) {
        const statusCounts = await this.prisma.ticket.groupBy({
            by: ['status'],
            _count: { status: true },
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
            },
        });
        const priorityCounts = await this.prisma.ticket.groupBy({
            by: ['priority'],
            _count: { priority: true },
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
            },
        });
        const categoryCounts = await this.prisma.ticket.groupBy({
            by: ['categoryId'],
            _count: { categoryId: true },
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
                categoryId: { not: null },
            },
        });
        const categories = await this.prisma.category.findMany();
        const categoryMap = new Map(categories.map(c => [c.id, c]));
        const totalTickets = await this.prisma.ticket.count({
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
            },
        });
        const resolvedTickets = await this.prisma.ticket.count({
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
                status: 'done',
            },
        });
        const resolvedWithTime = await this.prisma.ticket.findMany({
            where: {
                status: 'done',
                closedAt: { not: null },
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            select: {
                createdAt: true,
                closedAt: true,
            },
        });
        let avgResolutionTime = 0;
        if (resolvedWithTime.length > 0) {
            const totalTime = resolvedWithTime.reduce((sum, ticket) => {
                const diff = ticket.closedAt.getTime() - ticket.createdAt.getTime();
                return sum + diff;
            }, 0);
            avgResolutionTime = Math.round(totalTime / resolvedWithTime.length / (1000 * 60 * 60));
        }
        const dailyStats = await this.prisma.$queryRaw `
      SELECT CAST(createdAt AS DATE) as date, COUNT(*) as count
      FROM tickets
      WHERE createdAt >= ${startDate} AND createdAt <= ${endDate}
      GROUP BY CAST(createdAt AS DATE)
      ORDER BY date
    `;
        return {
            summary: {
                totalTickets,
                resolvedTickets,
                pendingTickets: totalTickets - resolvedTickets,
                avgResolutionTime,
                resolutionRate: totalTickets > 0 ? Math.round((resolvedTickets / totalTickets) * 100) : 0,
            },
            byStatus: statusCounts.map(s => ({
                status: s.status,
                count: s._count.status,
            })),
            byPriority: priorityCounts.map(p => ({
                priority: p.priority,
                count: p._count.priority,
            })),
            byCategory: categoryCounts.map(c => ({
                categoryId: c.categoryId,
                categoryName: categoryMap.get(c.categoryId)?.name || 'Unknown',
                categoryColor: categoryMap.get(c.categoryId)?.color || '#999',
                count: c._count.categoryId,
            })),
            dailyTrend: dailyStats.map(d => ({
                date: d.date,
                count: Number(d.count),
            })),
            dateRange: {
                start: startDate,
                end: endDate,
            },
        };
    }
    async getTechnicianPerformance(startDate, endDate) {
        const techPerformance = await this.prisma.ticket.groupBy({
            by: ['assignedTo'],
            _count: { id: true },
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
                assignedTo: { not: null },
            },
        });
        const technicians = await this.prisma.user.findMany({
            where: { role: 'technician' },
            select: { id: true, displayName: true },
        });
        const techMap = new Map(technicians.map(t => [t.id, t.displayName]));
        const resolvedCounts = await this.prisma.ticket.groupBy({
            by: ['assignedTo'],
            _count: { id: true },
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
                assignedTo: { not: null },
                status: 'done',
            },
        });
        const resolvedMap = new Map(resolvedCounts.map(r => [r.assignedTo, r._count.id]));
        return techPerformance.map(tp => ({
            technicianId: tp.assignedTo,
            technicianName: techMap.get(tp.assignedTo) || 'Unknown',
            totalAssigned: tp._count.id,
            resolved: resolvedMap.get(tp.assignedTo) || 0,
            resolutionRate: tp._count.id > 0
                ? Math.round(((resolvedMap.get(tp.assignedTo) || 0) / tp._count.id) * 100)
                : 0,
        }));
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map