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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketsService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path_1 = require("path");
const prisma_service_1 = require("../../prisma/prisma.service");
const line_service_1 = require("../line/line.service");
const events_gateway_1 = require("../../gateways/events.gateway");
let TicketsService = class TicketsService {
    constructor(prisma, lineService, eventsGateway) {
        this.prisma = prisma;
        this.lineService = lineService;
        this.eventsGateway = eventsGateway;
    }
    get ticketListInclude() {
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
    async findAll(query) {
        const { status, workflowCode, approvalStatus, categoryId, assignedTo, departmentId, priority, search, page = 1, limit = 20 } = query;
        const where = {};
        if (status)
            where.status = status;
        if (workflowCode)
            where.workflowCode = workflowCode;
        if (approvalStatus)
            where.approvalStatus = approvalStatus;
        if (categoryId)
            where.categoryId = categoryId;
        if (assignedTo)
            where.assignedTo = assignedTo;
        if (departmentId)
            where.departmentId = departmentId;
        if (priority)
            where.priority = priority;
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
    async findByCreator(lineUserId, limit = 10) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Ticket with ID ${id} not found`);
        }
        return ticket;
    }
    async findByTicketNo(ticketNo) {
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
            throw new common_1.NotFoundException(`Ticket ${ticketNo} not found`);
        }
        return ticket;
    }
    async create(createTicketDto) {
        let workflowCode = 'WO';
        let workflowTypeId = null;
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
        const ticketNo = await this.generateTicketNo(workflowCode);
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
        if (createTicketDto.images && createTicketDto.images.length > 0) {
            const uploadDir = (0, path_1.join)(process.cwd(), 'public', 'uploads', 'tickets', `${ticket.id}`);
            await fs_1.promises.mkdir(uploadDir, { recursive: true });
            const imagesData = [];
            for (let i = 0; i < createTicketDto.images.length; i++) {
                const imageStr = createTicketDto.images[i];
                let buffer;
                let ext = 'jpg';
                const match = /^data:(.+);base64,(.+)$/.exec(imageStr);
                if (match) {
                    const mime = match[1];
                    const b64 = match[2];
                    buffer = Buffer.from(b64, 'base64');
                    const parts = mime.split('/');
                    if (parts.length > 1)
                        ext = parts[1].split('+')[0];
                }
                else {
                    buffer = Buffer.from(imageStr, 'base64');
                }
                const filename = `ticket_${ticket.id}_${Date.now()}_${i}.${ext}`;
                const filePath = (0, path_1.join)(uploadDir, filename);
                await fs_1.promises.writeFile(filePath, buffer);
                const publicPath = `/api/images/tickets/${ticket.id}/${filename}`;
                imagesData.push({ ticketId: ticket.id, imageUrl: publicPath });
            }
            if (imagesData.length > 0) {
                await this.prisma.ticketImage.createMany({ data: imagesData });
            }
        }
        await this.createLog(ticket.id, 'created', null, initialStatus, null, null);
        this.eventsGateway.emitNewTicket(ticket);
        if (workflowCode === 'WR') {
            this.notifyManagersForApproval(ticket).catch(err => {
                console.error('Error notifying managers:', err);
            });
        }
        else {
            this.lineService.notifyAdminsNewTicket(ticket).catch(err => {
                console.error('Error notifying admins:', err);
            });
        }
        return ticket;
    }
    async update(id, updateTicketDto, userId) {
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
    async assign(id, assignTicketDto, userId) {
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
        await this.createLog(id, 'assigned', previousAssignee, updated.assignee?.displayName || null, userId, assignTicketDto.note ?? null);
        this.eventsGateway.emitTicketUpdated(updated);
        return updated;
    }
    async updateStatus(id, updateStatusDto, userId) {
        const ticket = await this.findOne(id);
        const previousStatus = ticket.status;
        const data = {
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
        await this.createLog(id, 'status_changed', previousStatus, updateStatusDto.status, userId, updateStatusDto.note ?? null);
        if (ticket.lineUserId) {
            try {
                if (updateStatusDto.status === 'done') {
                    await this.lineService.pushTicketCompleted(ticket.lineUserId, updated);
                }
                else if (['in_progress', 'cancel'].includes(updateStatusDto.status)) {
                    await this.lineService.pushTicketStatusUpdate(ticket.lineUserId, updated);
                }
            }
            catch (error) {
                console.error('Failed to send LINE notification:', error);
            }
        }
        this.eventsGateway.emitTicketUpdated(updated);
        return updated;
    }
    async cancel(id, userId, note) {
        return this.updateStatus(id, { status: 'cancel', note }, userId);
    }
    async approveTicket(id, managerId, note) {
        const ticket = await this.findOne(id);
        if (ticket.workflowCode !== 'WR') {
            throw new common_1.BadRequestException('Only WR tickets require approval');
        }
        if (ticket.approvalStatus !== 'pending') {
            throw new common_1.BadRequestException(`Ticket approval status is already '${ticket.approvalStatus}'`);
        }
        const updated = await this.prisma.ticket.update({
            where: { id },
            data: {
                approvalStatus: 'approved',
                approvedById: managerId,
                approvedAt: new Date(),
                status: 'new',
            },
            include: {
                category: true,
                assignee: {
                    select: { id: true, displayName: true },
                },
                department: true,
            },
        });
        await this.prisma.ticketApprovalLog.create({
            data: {
                ticketId: id,
                action: 'approved',
                managerId,
                reason: note || null,
            },
        });
        await this.createLog(id, 'approved', 'pending_approval', 'new', managerId, note || 'Manager approved');
        this.lineService.notifyAdminsNewTicket(updated).catch(err => {
            console.error('Error notifying admins after approval:', err);
        });
        if (ticket.lineUserId) {
            this.lineService.pushTicketApprovalResult(ticket.lineUserId, updated, 'approved').catch(err => {
                console.error('Error notifying user of approval:', err);
            });
        }
        this.eventsGateway.emitTicketUpdated(updated);
        return updated;
    }
    async rejectTicket(id, managerId, reason) {
        const ticket = await this.findOne(id);
        if (ticket.workflowCode !== 'WR') {
            throw new common_1.BadRequestException('Only WR tickets require approval');
        }
        if (ticket.approvalStatus !== 'pending') {
            throw new common_1.BadRequestException(`Ticket approval status is already '${ticket.approvalStatus}'`);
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
        await this.prisma.ticketApprovalLog.create({
            data: {
                ticketId: id,
                action: 'rejected',
                managerId,
                reason,
            },
        });
        await this.createLog(id, 'rejected', 'pending_approval', 'cancel', managerId, `Rejected: ${reason}`);
        if (ticket.lineUserId) {
            this.lineService.pushTicketApprovalResult(ticket.lineUserId, updated, 'rejected', reason).catch(err => {
                console.error('Error notifying user of rejection:', err);
            });
        }
        this.eventsGateway.emitTicketUpdated(updated);
        return updated;
    }
    async changeWorkflow(id, dto, userId) {
        const ticket = await this.findOne(id);
        const previousWorkflow = ticket.workflowCode;
        if (previousWorkflow === dto.workflowCode) {
            throw new common_1.BadRequestException(`Ticket is already ${dto.workflowCode}`);
        }
        const workflowType = await this.prisma.workflowType.findUnique({
            where: { code: dto.workflowCode },
        });
        const data = {
            workflowCode: dto.workflowCode,
            workflowTypeId: workflowType?.id || null,
        };
        data.ticketNo = await this.generateTicketNo(dto.workflowCode);
        if (dto.workflowCode === 'WR' && ticket.status === 'new') {
            data.status = 'pending_approval';
            data.approvalStatus = 'pending';
        }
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
        await this.createLog(id, 'workflow_changed', previousWorkflow, dto.workflowCode, userId, `Workflow changed from ${previousWorkflow} to ${dto.workflowCode}. New ticket no: ${data.ticketNo}`);
        if (dto.workflowCode === 'WR' && updated.status === 'pending_approval') {
            this.notifyManagersForApproval(updated).catch(err => {
                console.error('Error notifying managers after workflow change:', err);
            });
        }
        this.eventsGateway.emitTicketUpdated(updated);
        return updated;
    }
    async findPendingApprovals(departmentId) {
        const where = {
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
    async getLogs(ticketId) {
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
        const stats = {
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
        statusCounts.forEach((item) => {
            if (stats[item.status] !== undefined) {
                stats[item.status] = item._count.id;
            }
        });
        priorityCounts.forEach((item) => {
            stats.priority[item.priority] = item._count.id;
        });
        workflowCounts.forEach((item) => {
            stats.workflow[item.workflowCode] = item._count.id;
        });
        return stats;
    }
    async generateTicketNo(prefix = 'WO') {
        const today = new Date();
        const datePrefix = today.toISOString().slice(0, 10).replace(/-/g, '');
        const todayStart = new Date(today.setHours(0, 0, 0, 0));
        const todayEnd = new Date(today.setHours(23, 59, 59, 999));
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
    async createLog(ticketId, action, previousValue, newValue, changedById, note) {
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
    async notifyManagersForApproval(ticket) {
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
                }
                catch (err) {
                    console.error(`Failed to notify manager ${manager.displayName}:`, err);
                }
            }
        }
    }
};
exports.TicketsService = TicketsService;
exports.TicketsService = TicketsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => line_service_1.LineService))),
    __param(2, (0, common_1.Inject)((0, common_1.forwardRef)(() => events_gateway_1.EventsGateway))),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        line_service_1.LineService,
        events_gateway_1.EventsGateway])
], TicketsService);
//# sourceMappingURL=tickets.service.js.map