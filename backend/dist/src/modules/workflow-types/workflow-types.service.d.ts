import { PrismaService } from '../../prisma/prisma.service';
import { CreateWorkflowTypeDto } from './dto/create-workflow-type.dto';
import { UpdateWorkflowTypeDto } from './dto/update-workflow-type.dto';
export declare class WorkflowTypesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(includeInactive?: boolean): Promise<({
        _count: {
            categories: number;
            tickets: number;
        };
    } & {
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    })[]>;
    findOne(id: number): Promise<{
        _count: {
            categories: number;
            tickets: number;
        };
    } & {
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    findByCode(code: string): Promise<{
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    } | null>;
    create(dto: CreateWorkflowTypeDto): Promise<{
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    update(id: number, dto: UpdateWorkflowTypeDto): Promise<{
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    remove(id: number): Promise<{
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
}
