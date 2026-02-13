import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(startDate: Date, endDate: Date) {
    // Get ticket counts by status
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

    // Get ticket counts by priority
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

    // Get ticket counts by category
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

    // Get categories for mapping
    const categories = await this.prisma.category.findMany();
    const categoryMap = new Map(categories.map(c => [c.id, c]));

    // Get total counts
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

    // Calculate average resolution time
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
        const diff = ticket.closedAt!.getTime() - ticket.createdAt.getTime();
        return sum + diff;
      }, 0);
      avgResolutionTime = Math.round(totalTime / resolvedWithTime.length / (1000 * 60 * 60)); // hours
    }

    // Get daily ticket counts for chart
    const dailyStats = await this.prisma.$queryRaw<Array<{ date: Date; count: bigint }>>`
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
        avgResolutionTime, // in hours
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
        categoryName: categoryMap.get(c.categoryId!)?.name || 'Unknown',
        categoryColor: categoryMap.get(c.categoryId!)?.color || '#999',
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

  async getTechnicianPerformance(startDate: Date, endDate: Date) {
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

    // Get resolved counts per technician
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

    const resolvedMap = new Map(resolvedCounts.map(r => [r.assignedTo!, r._count.id]));

    return techPerformance.map(tp => ({
      technicianId: tp.assignedTo,
      technicianName: techMap.get(tp.assignedTo!) || 'Unknown',
      totalAssigned: tp._count.id,
      resolved: resolvedMap.get(tp.assignedTo!) || 0,
      resolutionRate: tp._count.id > 0 
        ? Math.round(((resolvedMap.get(tp.assignedTo!) || 0) / tp._count.id) * 100) 
        : 0,
    }));
  }
}
