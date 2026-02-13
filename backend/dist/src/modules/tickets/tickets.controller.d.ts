import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { ChangeWorkflowDto } from './dto/change-workflow.dto';
import { ApproveTicketDto } from './dto/approve-ticket.dto';
import { RejectTicketDto } from './dto/reject-ticket.dto';
export declare class TicketsController {
    private readonly ticketsService;
    constructor(ticketsService: TicketsService);
    findAll(query: QueryTicketDto): Promise<{
        success: boolean;
        data: ({
            department: {
                id: number;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                name: string;
                color: string;
                icon: string;
            } | null;
            images: {
                id: number;
                imageUrl: string;
            }[];
            assignee: {
                id: number;
                displayName: string;
            } | null;
            approvedBy: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getStats(): Promise<{
        success: boolean;
        data: Record<string, any>;
    }>;
    findPendingApprovals(departmentId?: string): Promise<{
        success: boolean;
        data: ({
            department: {
                id: number;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                name: string;
                color: string;
                icon: string;
            } | null;
            images: {
                id: number;
                imageUrl: string;
            }[];
            assignee: {
                id: number;
                displayName: string;
            } | null;
            approvedBy: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        })[];
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            approvalLogs: ({
                manager: {
                    id: number;
                    displayName: string;
                };
            } & {
                id: number;
                createdAt: Date;
                action: string;
                ticketId: number;
                reason: string | null;
                managerId: number;
            })[];
            category: ({
                workflowType: {
                    id: number;
                    isActive: boolean;
                    createdAt: Date;
                    name: string;
                    code: string;
                    description: string | null;
                } | null;
            } & {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            }) | null;
            images: {
                id: number;
                createdAt: Date;
                ticketId: number;
                imageUrl: string;
                lineMessageId: string | null;
            }[];
            workflowType: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
                description: string | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
                email: string | null;
            } | null;
            approvedBy: {
                id: number;
                displayName: string;
            } | null;
            logs: ({
                changedBy: {
                    id: number;
                    displayName: string;
                } | null;
            } & {
                id: number;
                createdAt: Date;
                action: string;
                ticketId: number;
                previousValue: string | null;
                newValue: string | null;
                note: string | null;
                changedById: number | null;
            })[];
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
    }>;
    findByTicketNo(ticketNo: string): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
    }>;
    create(createTicketDto: CreateTicketDto): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    update(id: number, updateTicketDto: UpdateTicketDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    assign(id: number, assignTicketDto: AssignTicketDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    updateStatus(id: number, updateStatusDto: UpdateStatusDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    cancel(id: number, userId: number, note?: string): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    getLogs(id: number): Promise<{
        success: boolean;
        data: ({
            changedBy: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            createdAt: Date;
            action: string;
            ticketId: number;
            previousValue: string | null;
            newValue: string | null;
            note: string | null;
            changedById: number | null;
        })[];
    }>;
    approveTicket(id: number, dto: ApproveTicketDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    rejectTicket(id: number, dto: RejectTicketDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
    changeWorkflow(id: number, dto: ChangeWorkflowDto, userId: number): Promise<{
        success: boolean;
        data: {
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
            category: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                color: string;
                icon: string;
                workflowTypeId: number | null;
            } | null;
            assignee: {
                id: number;
                displayName: string;
            } | null;
        } & {
            id: number;
            lineUserId: string;
            departmentId: number | null;
            createdAt: Date;
            updatedAt: Date;
            subject: string;
            description: string;
            status: string;
            categoryId: number | null;
            workflowTypeId: number | null;
            ticketNo: string;
            userName: string;
            priority: string;
            workflowCode: string;
            approvalStatus: string | null;
            approvedAt: Date | null;
            rejectionReason: string | null;
            closedAt: Date | null;
            assignedTo: number | null;
            approvedById: number | null;
        };
        message: string;
    }>;
}
