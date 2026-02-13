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
var EventsGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const common_1 = require("@nestjs/common");
const socket_io_1 = require("socket.io");
let EventsGateway = EventsGateway_1 = class EventsGateway {
    constructor() {
        this.logger = new common_1.Logger(EventsGateway_1.name);
        this.connectedClients = new Map();
    }
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
        this.connectedClients.set(client.id, {});
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
        this.connectedClients.delete(client.id);
    }
    handleAuth(client, data) {
        this.connectedClients.set(client.id, data);
        this.logger.log(`Client ${client.id} authenticated as user ${data.userId}`);
        if (data.role) {
            client.join(`role:${data.role}`);
        }
        client.join(`user:${data.userId}`);
        return { success: true };
    }
    handleJoinDashboard(client) {
        client.join('dashboard');
        this.logger.log(`Client ${client.id} joined dashboard`);
        return { success: true };
    }
    handleLeaveDashboard(client) {
        client.leave('dashboard');
        this.logger.log(`Client ${client.id} left dashboard`);
        return { success: true };
    }
    emitNewTicket(ticket) {
        this.logger.log(`Emitting new ticket: ${ticket.id}`);
        this.server.to('dashboard').emit('ticket:new', ticket);
    }
    emitTicketUpdated(ticket) {
        this.logger.log(`Emitting ticket update: ${ticket.id}`);
        this.server.to('dashboard').emit('ticket:updated', ticket);
        if (ticket.assignedTo) {
            this.server.to(`user:${ticket.assignedTo}`).emit('ticket:updated', ticket);
        }
    }
    emitTicketAssigned(ticket) {
        this.logger.log(`Emitting ticket assigned: ${ticket.id}`);
        this.server.to('dashboard').emit('ticket:assigned', ticket);
        if (ticket.assignedTo) {
            this.server.to(`user:${ticket.assignedTo}`).emit('ticket:assigned', ticket);
        }
    }
    emitTicketStatusChanged(ticket) {
        this.logger.log(`Emitting ticket status change: ${ticket.id} -> ${ticket.status}`);
        this.server.to('dashboard').emit('ticket:status-changed', ticket);
        this.server.to('role:admin').emit('ticket:status-changed', ticket);
        if (ticket.assignedTo) {
            this.server.to(`user:${ticket.assignedTo}`).emit('ticket:status-changed', ticket);
        }
    }
    emitStatsUpdated(stats) {
        this.logger.log('Emitting stats update');
        this.server.to('dashboard').emit('stats:updated', stats);
    }
    emitUserCreated(user) {
        this.logger.log(`Emitting user created: ${user.id} - ${user.displayName}`);
        this.server.to('role:admin').emit('user:created', user);
    }
    emitUserUpdated(user) {
        this.logger.log(`Emitting user updated: ${user.id}`);
        this.server.to('role:admin').emit('user:updated', user);
    }
    getConnectedClientsCount() {
        return this.connectedClients.size;
    }
};
exports.EventsGateway = EventsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], EventsGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('auth'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleAuth", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('join-dashboard'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleJoinDashboard", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave-dashboard'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleLeaveDashboard", null);
exports.EventsGateway = EventsGateway = EventsGateway_1 = __decorate([
    (0, common_1.Injectable)(),
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
            credentials: true,
        },
        namespace: '/events',
    })
], EventsGateway);
//# sourceMappingURL=events.gateway.js.map