import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private readonly logger;
    private connectedClients;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleAuth(client: Socket, data: {
        userId: number;
        role: string;
    }): {
        success: boolean;
    };
    handleJoinDashboard(client: Socket): {
        success: boolean;
    };
    handleLeaveDashboard(client: Socket): {
        success: boolean;
    };
    emitNewTicket(ticket: any): void;
    emitTicketUpdated(ticket: any): void;
    emitTicketAssigned(ticket: any): void;
    emitTicketStatusChanged(ticket: any): void;
    emitStatsUpdated(stats: any): void;
    emitUserCreated(user: any): void;
    emitUserUpdated(user: any): void;
    getConnectedClientsCount(): number;
}
