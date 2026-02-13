import { FlexMessage } from '@line/bot-sdk';
interface TicketSession {
    categoryId?: number;
    categoryName?: string;
    subject?: string;
    description?: string;
    images?: string[];
}
export declare class LineFlexMessageService {
    private readonly statusColors;
    private readonly statusLabels;
    createWelcomeMessage(): FlexMessage;
    createMenuMessage(): FlexMessage;
    createCategorySelectMessage(categories: any[]): FlexMessage;
    createImagePromptMessage(): FlexMessage;
    createImageReceivedMessage(count: number): FlexMessage;
    createConfirmTicketMessage(session: TicketSession): FlexMessage;
    createTicketCreatedMessage(ticket: any): FlexMessage;
    createTicketListMessage(tickets: any[]): FlexMessage;
    createTicketDetailMessage(ticket: any): FlexMessage;
    createStatusUpdateMessage(ticket: any): FlexMessage;
    createAssignedMessage(ticket: any, technicianName: string): FlexMessage;
    createCompletedMessage(ticket: any): FlexMessage;
    private formatDate;
    createAdminNewTicketNotification(ticket: any, webUrl: string, lineUserId?: string): FlexMessage;
    createTechnicianSelectMessage(ticket: any, technicians: any[]): FlexMessage;
    createAdminStatusChangeMessage(ticket: any): FlexMessage;
    createManagerApprovalRequestMessage(ticket: any, webUrl: string, managerLineUserId?: string): FlexMessage;
    createRejectReasonMessage(ticketId: number): FlexMessage;
    createApprovalResultMessage(ticket: any, result: 'approved' | 'rejected', reason?: string): FlexMessage;
}
export {};
