import { PrismaService } from '../../prisma/prisma.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
export declare class DepartmentsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(includeInactive?: boolean): Promise<({
        _count: {
            tickets: number;
            users: number;
        };
    } & {
        code: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
    })[]>;
    findOne(id: number): Promise<{
        _count: {
            tickets: number;
            users: number;
        };
    } & {
        code: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    create(dto: CreateDepartmentDto): Promise<{
        code: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    update(id: number, dto: UpdateDepartmentDto): Promise<{
        code: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
    remove(id: number): Promise<{
        code: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        id: number;
    }>;
}
