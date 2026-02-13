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
exports.TicketsController = void 0;
const common_1 = require("@nestjs/common");
const tickets_service_1 = require("./tickets.service");
const create_ticket_dto_1 = require("./dto/create-ticket.dto");
const update_ticket_dto_1 = require("./dto/update-ticket.dto");
const assign_ticket_dto_1 = require("./dto/assign-ticket.dto");
const update_status_dto_1 = require("./dto/update-status.dto");
const query_ticket_dto_1 = require("./dto/query-ticket.dto");
const change_workflow_dto_1 = require("./dto/change-workflow.dto");
const approve_ticket_dto_1 = require("./dto/approve-ticket.dto");
const reject_ticket_dto_1 = require("./dto/reject-ticket.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const decorators_1 = require("../../common/decorators");
let TicketsController = class TicketsController {
    constructor(ticketsService) {
        this.ticketsService = ticketsService;
    }
    async findAll(query) {
        const result = await this.ticketsService.findAll(query);
        return {
            success: true,
            data: result.tickets,
            pagination: result.pagination,
        };
    }
    async getStats() {
        const stats = await this.ticketsService.getStats();
        return {
            success: true,
            data: stats,
        };
    }
    async findPendingApprovals(departmentId) {
        const tickets = await this.ticketsService.findPendingApprovals(departmentId ? parseInt(departmentId, 10) : undefined);
        return {
            success: true,
            data: tickets,
        };
    }
    async findOne(id) {
        const ticket = await this.ticketsService.findOne(id);
        return {
            success: true,
            data: ticket,
        };
    }
    async findByTicketNo(ticketNo) {
        const ticket = await this.ticketsService.findByTicketNo(ticketNo);
        return {
            success: true,
            data: ticket,
        };
    }
    async create(createTicketDto) {
        const ticket = await this.ticketsService.create(createTicketDto);
        return {
            success: true,
            data: ticket,
            message: 'Ticket created successfully',
        };
    }
    async update(id, updateTicketDto, userId) {
        const ticket = await this.ticketsService.update(id, updateTicketDto, userId);
        return {
            success: true,
            data: ticket,
            message: 'Ticket updated successfully',
        };
    }
    async assign(id, assignTicketDto, userId) {
        const ticket = await this.ticketsService.assign(id, assignTicketDto, userId);
        return {
            success: true,
            data: ticket,
            message: 'Ticket assigned successfully',
        };
    }
    async updateStatus(id, updateStatusDto, userId) {
        const ticket = await this.ticketsService.updateStatus(id, updateStatusDto, userId);
        return {
            success: true,
            data: ticket,
            message: 'Ticket status updated successfully',
        };
    }
    async cancel(id, userId, note) {
        const ticket = await this.ticketsService.cancel(id, userId, note);
        return {
            success: true,
            data: ticket,
            message: 'Ticket cancelled successfully',
        };
    }
    async getLogs(id) {
        const logs = await this.ticketsService.getLogs(id);
        return {
            success: true,
            data: logs,
        };
    }
    async approveTicket(id, dto, userId) {
        const ticket = await this.ticketsService.approveTicket(id, userId, dto.note);
        return {
            success: true,
            data: ticket,
            message: 'Ticket approved successfully',
        };
    }
    async rejectTicket(id, dto, userId) {
        const ticket = await this.ticketsService.rejectTicket(id, userId, dto.reason);
        return {
            success: true,
            data: ticket,
            message: 'Ticket rejected',
        };
    }
    async changeWorkflow(id, dto, userId) {
        const ticket = await this.ticketsService.changeWorkflow(id, dto, userId);
        return {
            success: true,
            data: ticket,
            message: `Workflow changed to ${dto.workflowCode}`,
        };
    }
};
exports.TicketsController = TicketsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_ticket_dto_1.QueryTicketDto]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('pending-approvals'),
    __param(0, (0, common_1.Query)('departmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "findPendingApprovals", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('no/:ticketNo'),
    __param(0, (0, common_1.Param)('ticketNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "findByTicketNo", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ticket_dto_1.CreateTicketDto]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_ticket_dto_1.UpdateTicketDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/assign'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, assign_ticket_dto_1.AssignTicketDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "assign", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_status_dto_1.UpdateStatusDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)('note')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "cancel", null);
__decorate([
    (0, common_1.Get)(':id/logs'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "getLogs", null);
__decorate([
    (0, common_1.Patch)(':id/approve'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('manager', 'admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, approve_ticket_dto_1.ApproveTicketDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "approveTicket", null);
__decorate([
    (0, common_1.Patch)(':id/reject'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('manager', 'admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, reject_ticket_dto_1.RejectTicketDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "rejectTicket", null);
__decorate([
    (0, common_1.Patch)(':id/workflow'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, change_workflow_dto_1.ChangeWorkflowDto, Number]),
    __metadata("design:returntype", Promise)
], TicketsController.prototype, "changeWorkflow", null);
exports.TicketsController = TicketsController = __decorate([
    (0, common_1.Controller)('tickets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [tickets_service_1.TicketsService])
], TicketsController);
//# sourceMappingURL=tickets.controller.js.map