import { PrismaService } from '../../prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { ChangeWorkflowDto } from './dto/change-workflow.dto';
import { LineService } from '../line/line.service';
import { EventsGateway } from '../../gateways/events.gateway';
export declare class TicketsService {
    private prisma;
    private lineService;
    private eventsGateway;
    constructor(prisma: PrismaService, lineService: LineService, eventsGateway: EventsGateway);
    private get ticketListInclude();
    findAll(query: QueryTicketDto): Promise<{
        tickets: ({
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
    findByCreator(lineUserId: string, limit?: number): Promise<{
        tickets: ({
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
        })[];
    }>;
    findOne(id: number): Promise<{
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
    }>;
    findByTicketNo(ticketNo: string): Promise<{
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
    }>;
    create(createTicketDto: CreateTicketDto): Promise<{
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
    }>;
    update(id: number, updateTicketDto: UpdateTicketDto, userId?: number): Promise<{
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
    }>;
    assign(id: number, assignTicketDto: AssignTicketDto, userId: number): Promise<{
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
    }>;
    updateStatus(id: number, updateStatusDto: UpdateStatusDto, userId: number): Promise<{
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
    }>;
    cancel(id: number, userId: number, note?: string): Promise<{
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
    }>;
    approveTicket(id: number, managerId: number, note?: string): Promise<{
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
    }>;
    rejectTicket(id: number, managerId: number, reason: string): Promise<{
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
    }>;
    changeWorkflow(id: number, dto: ChangeWorkflowDto, userId: number): Promise<{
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
    }>;
    findPendingApprovals(departmentId?: number): Promise<({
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
    })[]>;
    getLogs(ticketId: number): Promise<({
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
    })[]>;
    getStats(): Promise<Record<string, any>>;
    private generateTicketNo;
    private createLog;
    private notifyManagersForApproval;
}
