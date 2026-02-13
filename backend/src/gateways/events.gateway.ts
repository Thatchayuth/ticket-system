import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Logger, Injectable } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@Injectable()
@WebSocketGateway({
  cors: {
    origin: '*',
    credentials: true,
  },
  namespace: '/events',
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(EventsGateway.name);
  private connectedClients = new Map<string, { userId?: number; role?: string }>();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    this.connectedClients.set(client.id, {});
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    this.connectedClients.delete(client.id);
  }

  @SubscribeMessage('auth')
  handleAuth(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { userId: number; role: string },
  ) {
    this.connectedClients.set(client.id, data);
    this.logger.log(`Client ${client.id} authenticated as user ${data.userId}`);
    
    // Join role-based room
    if (data.role) {
      client.join(`role:${data.role}`);
    }
    client.join(`user:${data.userId}`);
    
    return { success: true };
  }

  @SubscribeMessage('join-dashboard')
  handleJoinDashboard(@ConnectedSocket() client: Socket) {
    client.join('dashboard');
    this.logger.log(`Client ${client.id} joined dashboard`);
    return { success: true };
  }

  @SubscribeMessage('leave-dashboard')
  handleLeaveDashboard(@ConnectedSocket() client: Socket) {
    client.leave('dashboard');
    this.logger.log(`Client ${client.id} left dashboard`);
    return { success: true };
  }

  // Emit events
  emitNewTicket(ticket: any) {
    this.logger.log(`Emitting new ticket: ${ticket.id}`);
    // Only emit to dashboard room to avoid duplicates
    // Users viewing dashboard will be in this room
    this.server.to('dashboard').emit('ticket:new', ticket);
  }

  emitTicketUpdated(ticket: any) {
    this.logger.log(`Emitting ticket update: ${ticket.id}`);
    // Only emit to dashboard room to avoid duplicates
    this.server.to('dashboard').emit('ticket:updated', ticket);
    
    // Notify assigned technician if they're not viewing dashboard
    if (ticket.assignedTo) {
      this.server.to(`user:${ticket.assignedTo}`).emit('ticket:updated', ticket);
    }
  }

  emitTicketAssigned(ticket: any) {
    this.logger.log(`Emitting ticket assigned: ${ticket.id}`);
    this.server.to('dashboard').emit('ticket:assigned', ticket);
    
    // Notify assigned technician
    if (ticket.assignedTo) {
      this.server.to(`user:${ticket.assignedTo}`).emit('ticket:assigned', ticket);
    }
  }

  emitTicketStatusChanged(ticket: any) {
    this.logger.log(`Emitting ticket status change: ${ticket.id} -> ${ticket.status}`);
    this.server.to('dashboard').emit('ticket:status-changed', ticket);
    this.server.to('role:admin').emit('ticket:status-changed', ticket);
    
    // Notify assigned technician
    if (ticket.assignedTo) {
      this.server.to(`user:${ticket.assignedTo}`).emit('ticket:status-changed', ticket);
    }
  }

  emitStatsUpdated(stats: any) {
    this.logger.log('Emitting stats update');
    this.server.to('dashboard').emit('stats:updated', stats);
  }

  emitUserCreated(user: any) {
    this.logger.log(`Emitting user created: ${user.id} - ${user.displayName}`);
    this.server.to('role:admin').emit('user:created', user);
  }

  emitUserUpdated(user: any) {
    this.logger.log(`Emitting user updated: ${user.id}`);
    this.server.to('role:admin').emit('user:updated', user);
  }

  // Get connected clients count
  getConnectedClientsCount(): number {
    return this.connectedClients.size;
  }
}
