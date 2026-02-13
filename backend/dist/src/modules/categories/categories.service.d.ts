import { PrismaService } from '../../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(includeInactive?: boolean): Promise<({
        workflowType: {
            code: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            id: number;
        } | null;
    } & {
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
        color: string;
        icon: string;
        workflowTypeId: number | null;
    })[]>;
    findOne(id: number): Promise<{
        workflowType: {
            code: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            id: number;
        } | null;
    } & {
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
        color: string;
        icon: string;
        workflowTypeId: number | null;
    }>;
    create(createCategoryDto: CreateCategoryDto): Promise<{
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
        color: string;
        icon: string;
        workflowTypeId: number | null;
    }>;
    update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<{
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
        color: string;
        icon: string;
        workflowTypeId: number | null;
    }>;
    remove(id: number): Promise<{
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
        color: string;
        icon: string;
        workflowTypeId: number | null;
    }>;
    getStats(): Promise<{
        id: number;
        name: string;
        color: string;
        icon: string;
        ticketCount: number;
    }[]>;
}
