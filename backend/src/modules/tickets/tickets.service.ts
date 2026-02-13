import { Injectable, NotFoundException, BadRequestException, Inject, forwardRef } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { ChangeWorkflowDto } from './dto/change-workflow.dto';
import { LineService } from '../line/line.service';
import { EventsGateway } from '../../gateways/events.gateway';

@Injectable()
export class TicketsService {
  constructor(
    private prisma: PrismaService,
    @Inject(forwardRef(() => LineService))
    private lineService: LineService,
    @Inject(forwardRef(() => EventsGateway))
    private eventsGateway: EventsGateway,
  ) {}

  // ======================== Ticket include helper ========================
  private get ticketListInclude() {
    return {
      category: {
        select: { id: true, name: true, color: true, icon: true },
      },
      assignee: {
        select: { id: true, displayName: true },
      },
      approvedBy: {
        select: { id: true, displayName: true },
      },
      department: {
        select: { id: true, name: true, code: true },
      },
      images: {
        select: { id: true, imageUrl: true },
      },
    };
  }

  // ======================== FIND ALL ========================
  async findAll(query: QueryTicketDto) {
    const { status, workflowCode, approvalStatus, categoryId, assignedTo, departmentId, priority, search, page = 1, limit = 20 } = query;

    const where: any = {};

    if (status) where.status = status;
    if (workflowCode) where.workflowCode = workflowCode;
    if (approvalStatus) where.approvalStatus = approvalStatus;
    if (categoryId) where.categoryId = categoryId;
    if (assignedTo) where.assignedTo = assignedTo;
    if (departmentId) where.departmentId = departmentId;
    if (priority) where.priority = priority;
    if (search) {
      where.OR = [
        { ticketNo: { contains: search } },
        { subject: { contains: search } },
        { userName: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const skip = (page - 1) * limit;

    const [tickets, total] = await Promise.all([
      this.prisma.ticket.findMany({
        where,
        skip,
        take: limit,
        include: this.ticketListInclude,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.ticket.count({ where }),
    ]);

    return {
      tickets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ======================== FIND BY CREATOR ========================
  async findByCreator(lineUserId: string, limit: number = 10) {
    const tickets = await this.prisma.ticket.findMany({
      where: { lineUserId },
      take: limit,
      include: {
        category: {
          select: { id: true, name: true, color: true, icon: true },
        },
        assignee: {
          select: { id: true, displayName: true },
        },
        department: {
          select: { id: true, name: true, code: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { tickets };
  }

  // ======================== FIND ONE ========================
  async findOne(id: number) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
      include: {
        category: {
          include: { workflowType: true },
        },
        assignee: {
          select: { id: true, displayName: true, email: true },
        },
        approvedBy: {
          select: { id: true, displayName: true },
        },
        department: true,
        workflowType: true,
        images: true,
        logs: {
          include: {
            changedBy: {
              select: { id: true, displayName: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        approvalLogs: {
          include: {
            manager: {
              select: { id: true, displayName: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    return ticket;
  }

  // ======================== FIND BY TICKET NO ========================
  async findByTicketNo(ticketNo: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { ticketNo },
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket ${ticketNo} not found`);
    }

    return ticket;
  }

  // ======================== CREATE ========================
  async create(createTicketDto: CreateTicketDto) {
    // Determine workflow type from category
    let workflowCode = 'WO'; // Default: Work Order (direct to admin)
    let workflowTypeId: number | null = null;

    if (createTicketDto.categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: createTicketDto.categoryId },
        include: { workflowType: true },
      });
      if (category?.workflowType) {
        workflowCode = category.workflowType.code;
        workflowTypeId = category.workflowType.id;
      }
    }

    // Generate ticket number with WO/WR prefix
    const ticketNo = await this.generateTicketNo(workflowCode);

    // Determine initial status based on workflow
    // WO → new (goes directly to admin)
    // WR → pending_approval (needs manager approval first)
    const initialStatus = workflowCode === 'WR' ? 'pending_approval' : 'new';
    const approvalStatus = workflowCode === 'WR' ? 'pending' : null;

    const ticket = await this.prisma.ticket.create({
      data: {
        ticketNo,
        lineUserId: createTicketDto.lineUserId,
        userName: createTicketDto.userName,
        subject: createTicketDto.subject,
        description: createTicketDto.description,
        categoryId: createTicketDto.categoryId,
        departmentId: createTicketDto.departmentId || null,
        priority: createTicketDto.priority || 'medium',
        workflowCode,
        workflowTypeId,
        status: initialStatus,
        approvalStatus,
      },
      include: {
        category: true,
        department: true,
      },
    });

    // Save images if provided
    if (createTicketDto.images && createTicketDto.images.length > 0) {
      const uploadDir = join(process.cwd(), 'public', 'uploads', 'tickets', `${ticket.id}`);
      await fs.mkdir(uploadDir, { recursive: true });

      const imagesData = [] as { ticketId: number; imageUrl: string }[];

      for (let i = 0; i < createTicketDto.images.length; i++) {
        const imageStr = createTicketDto.images[i];
        let buffer: Buffer;
        let ext = 'jpg';

        const match = /^data:(.+);base64,(.+)$/.exec(imageStr);
        if (match) {
          const mime = match[1];
          const b64 = match[2];
          buffer = Buffer.from(b64, 'base64');
          const parts = mime.split('/');
          if (parts.length > 1) ext = parts[1].split('+')[0];
        } else {
          buffer = Buffer.from(imageStr, 'base64');
        }

        const filename = `ticket_${ticket.id}_${Date.now()}_${i}.${ext}`;
        const filePath = join(uploadDir, filename);
        await fs.writeFile(filePath, buffer);

        const publicPath = `/api/images/tickets/${ticket.id}/${filename}`;
        imagesData.push({ ticketId: ticket.id, imageUrl: publicPath });
      }

      if (imagesData.length > 0) {
        await this.prisma.ticketImage.createMany({ data: imagesData });
      }
    }

    // Create log
    await this.createLog(ticket.id, 'created', null, initialStatus, null, null);

    // Emit realtime event
    this.eventsGateway.emitNewTicket(ticket);

    if (workflowCode === 'WR') {
      // WR flow: Notify managers for approval
      this.notifyManagersForApproval(ticket).catch(err => {
        console.error('Error notifying managers:', err);
      });
    } else {
      // WO flow: Notify admins directly (existing behavior)
      this.lineService.notifyAdminsNewTicket(ticket).catch(err => {
        console.error('Error notifying admins:', err);
      });
    }

    return ticket;
  }

  // ======================== UPDATE ========================
  async update(id: number, updateTicketDto: UpdateTicketDto, userId?: number) {
    const ticket = await this.findOne(id);

    const updated = await this.prisma.ticket.update({
      where: { id },
      data: updateTicketDto,
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    return updated;
  }

  // ======================== ASSIGN ========================
  async assign(id: number, assignTicketDto: AssignTicketDto, userId: number) {
    const ticket = await this.findOne(id);
    const previousAssignee = ticket.assignee?.displayName || null;

    const updated = await this.prisma.ticket.update({
      where: { id },
      data: {
        assignedTo: assignTicketDto.assignedTo,
        status: 'in_progress',
      },
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    await this.createLog(
      id,
      'assigned',
      previousAssignee,
      updated.assignee?.displayName || null,
      userId,
      assignTicketDto.note ?? null,
    );

    this.eventsGateway.emitTicketUpdated(updated);

    return updated;
  }

  // ======================== UPDATE STATUS ========================
  async updateStatus(id: number, updateStatusDto: UpdateStatusDto, userId: number) {
    const ticket = await this.findOne(id);
    const previousStatus = ticket.status;

    const data: any = {
      status: updateStatusDto.status,
    };

    if (['done', 'cancel'].includes(updateStatusDto.status)) {
      data.closedAt = new Date();
    }

    const updated = await this.prisma.ticket.update({
      where: { id },
      data,
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    await this.createLog(
      id,
      'status_changed',
      previousStatus,
      updateStatusDto.status,
      userId,
      updateStatusDto.note ?? null,
    );

    // Send LINE notification to user
    if (ticket.lineUserId) {
      try {
        if (updateStatusDto.status === 'done') {
          await this.lineService.pushTicketCompleted(ticket.lineUserId, updated);
        } else if (['in_progress', 'cancel'].includes(updateStatusDto.status)) {
          await this.lineService.pushTicketStatusUpdate(ticket.lineUserId, updated);
        }
      } catch (error) {
        console.error('Failed to send LINE notification:', error);
      }
    }

    this.eventsGateway.emitTicketUpdated(updated);

    return updated;
  }

  async cancel(id: number, userId: number, note?: string) {
    return this.updateStatus(id, { status: 'cancel', note }, userId);
  }

  // ======================== MANAGER APPROVE ========================
  async approveTicket(id: number, managerId: number, note?: string) {
    const ticket = await this.findOne(id);

    if (ticket.workflowCode !== 'WR') {
      throw new BadRequestException('Only WR tickets require approval');
    }
    if (ticket.approvalStatus !== 'pending') {
      throw new BadRequestException(`Ticket approval status is already '${ticket.approvalStatus}'`);
    }

    const updated = await this.prisma.ticket.update({
      where: { id },
      data: {
        approvalStatus: 'approved',
        approvedById: managerId,
        approvedAt: new Date(),
        status: 'new', // Move to "new" so admin can process
      },
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    // Create approval log
    await this.prisma.ticketApprovalLog.create({
      data: {
        ticketId: id,
        action: 'approved',
        managerId,
        reason: note || null,
      },
    });

    await this.createLog(id, 'approved', 'pending_approval', 'new', managerId, note || 'Manager approved');

    // Notify admins that a WR ticket has been approved
    this.lineService.notifyAdminsNewTicket(updated).catch(err => {
      console.error('Error notifying admins after approval:', err);
    });

    // Notify the user that their WR ticket was approved
    if (ticket.lineUserId) {
      this.lineService.pushTicketApprovalResult(ticket.lineUserId, updated, 'approved').catch(err => {
        console.error('Error notifying user of approval:', err);
      });
    }

    this.eventsGateway.emitTicketUpdated(updated);

    return updated;
  }

  // ======================== MANAGER REJECT ========================
  async rejectTicket(id: number, managerId: number, reason: string) {
    const ticket = await this.findOne(id);

    if (ticket.workflowCode !== 'WR') {
      throw new BadRequestException('Only WR tickets require approval');
    }
    if (ticket.approvalStatus !== 'pending') {
      throw new BadRequestException(`Ticket approval status is already '${ticket.approvalStatus}'`);
    }

    const updated = await this.prisma.ticket.update({
      where: { id },
      data: {
        approvalStatus: 'rejected',
        approvedById: managerId,
        approvedAt: new Date(),
        rejectionReason: reason,
        status: 'cancel',
        closedAt: new Date(),
      },
      include: {
        category: true,
        department: true,
      },
    });

    // Create approval log
    await this.prisma.ticketApprovalLog.create({
      data: {
        ticketId: id,
        action: 'rejected',
        managerId,
        reason,
      },
    });

    await this.createLog(id, 'rejected', 'pending_approval', 'cancel', managerId, `Rejected: ${reason}`);

    // Notify the user that their WR ticket was rejected
    if (ticket.lineUserId) {
      this.lineService.pushTicketApprovalResult(ticket.lineUserId, updated, 'rejected', reason).catch(err => {
        console.error('Error notifying user of rejection:', err);
      });
    }

    this.eventsGateway.emitTicketUpdated(updated);

    return updated;
  }

  // ======================== CHANGE WORKFLOW (WO ↔ WR) ========================
  async changeWorkflow(id: number, dto: ChangeWorkflowDto, userId: number) {
    const ticket = await this.findOne(id);
    const previousWorkflow = ticket.workflowCode;

    if (previousWorkflow === dto.workflowCode) {
      throw new BadRequestException(`Ticket is already ${dto.workflowCode}`);
    }

    // Find the workflow type record
    const workflowType = await this.prisma.workflowType.findUnique({
      where: { code: dto.workflowCode },
    });

    const data: any = {
      workflowCode: dto.workflowCode,
      workflowTypeId: workflowType?.id || null,
    };

    // Generate new ticket number with new prefix
    data.ticketNo = await this.generateTicketNo(dto.workflowCode);

    // If changing to WR and ticket is "new", set to pending_approval
    if (dto.workflowCode === 'WR' && ticket.status === 'new') {
      data.status = 'pending_approval';
      data.approvalStatus = 'pending';
    }

    // If changing to WO and ticket is pending_approval, move to "new"
    if (dto.workflowCode === 'WO' && ticket.status === 'pending_approval') {
      data.status = 'new';
      data.approvalStatus = null;
    }

    const updated = await this.prisma.ticket.update({
      where: { id },
      data,
      include: {
        category: true,
        assignee: {
          select: { id: true, displayName: true },
        },
        department: true,
      },
    });

    await this.createLog(
      id,
      'workflow_changed',
      previousWorkflow,
      dto.workflowCode,
      userId,
      `Workflow changed from ${previousWorkflow} to ${dto.workflowCode}. New ticket no: ${data.ticketNo}`,
    );

    // If changed to WR and needs approval, notify managers
    if (dto.workflowCode === 'WR' && updated.status === 'pending_approval') {
      this.notifyManagersForApproval(updated).catch(err => {
        console.error('Error notifying managers after workflow change:', err);
      });
    }

    this.eventsGateway.emitTicketUpdated(updated);

    return updated;
  }

  // ======================== FIND PENDING APPROVALS (for managers) ========================
  async findPendingApprovals(departmentId?: number) {
    const where: any = {
      workflowCode: 'WR',
      approvalStatus: 'pending',
      status: 'pending_approval',
    };
    if (departmentId) {
      where.departmentId = departmentId;
    }

    return this.prisma.ticket.findMany({
      where,
      include: this.ticketListInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  // ======================== LOGS ========================
  async getLogs(ticketId: number) {
    return this.prisma.ticketLog.findMany({
      where: { ticketId },
      include: {
        changedBy: {
          select: { id: true, displayName: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ======================== STATS ========================
  async getStats() {
    const [statusCounts, todayCount, priorityCounts, workflowCounts, pendingApprovalCount] = await Promise.all([
      this.prisma.ticket.groupBy({
        by: ['status'],
        _count: { id: true },
      }),
      this.prisma.ticket.count({
        where: {
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      }),
      this.prisma.ticket.groupBy({
        by: ['priority'],
        where: { status: { in: ['new', 'in_progress', 'pending_approval'] } },
        _count: { id: true },
      }),
      this.prisma.ticket.groupBy({
        by: ['workflowCode'],
        where: { status: { notIn: ['done', 'cancel'] } },
        _count: { id: true },
      }),
      this.prisma.ticket.count({
        where: {
          workflowCode: 'WR',
          approvalStatus: 'pending',
          status: 'pending_approval',
        },
      }),
    ]);

    const stats: Record<string, any> = {
      new: 0,
      pending_approval: 0,
      approved: 0,
      in_progress: 0,
      done: 0,
      cancel: 0,
      today: todayCount,
      pendingApproval: pendingApprovalCount,
      priority: { low: 0, medium: 0, high: 0, urgent: 0 },
      workflow: { WO: 0, WR: 0 },
    };

    statusCounts.forEach((item: { status: string; _count: { id: number } }) => {
      if (stats[item.status] !== undefined) {
        stats[item.status] = item._count.id;
      }
    });

    priorityCounts.forEach((item: { priority: string; _count: { id: number } }) => {
      stats.priority[item.priority] = item._count.id;
    });

    workflowCounts.forEach((item: { workflowCode: string; _count: { id: number } }) => {
      stats.workflow[item.workflowCode] = item._count.id;
    });

    return stats;
  }

  // ======================== GENERATE TICKET NO ========================
  private async generateTicketNo(prefix: string = 'WO'): Promise<string> {
    const today = new Date();
    const datePrefix = today.toISOString().slice(0, 10).replace(/-/g, '');

    const todayStart = new Date(today.setHours(0, 0, 0, 0));
    const todayEnd = new Date(today.setHours(23, 59, 59, 999));

    // Count tickets with this prefix for today
    const count = await this.prisma.ticket.count({
      where: {
        ticketNo: { startsWith: prefix },
        createdAt: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    });

    const sequence = String(count + 1).padStart(4, '0');
    return `${prefix}${datePrefix}${sequence}`;
  }

  // ======================== CREATE LOG ========================
  private async createLog(
    ticketId: number,
    action: string,
    previousValue: string | null,
    newValue: string | null,
    changedById: number | null,
    note: string | null,
  ) {
    return this.prisma.ticketLog.create({
      data: {
        ticketId,
        action,
        previousValue,
        newValue,
        changedById,
        note,
      },
    });
  }

  // ======================== NOTIFY MANAGERS FOR APPROVAL ========================
  private async notifyManagersForApproval(ticket: any) {
    // Find managers who have LINE userId (optionally by department)
    const managers = await this.prisma.user.findMany({
      where: {
        role: 'manager',
        isActive: true,
        lineUserId: { not: null },
        ...(ticket.departmentId ? { departmentId: ticket.departmentId } : {}),
      },
      select: {
        id: true,
        displayName: true,
        lineUserId: true,
      },
    });

    console.log(`[WR] Notifying ${managers.length} managers for ticket ${ticket.ticketNo}`);

    for (const manager of managers) {
      if (manager.lineUserId) {
        try {
          await this.lineService.pushManagerApprovalRequest(manager.lineUserId, ticket);
        } catch (err) {
          console.error(`Failed to notify manager ${manager.displayName}:`, err);
        }
      }
    }
  }
}
