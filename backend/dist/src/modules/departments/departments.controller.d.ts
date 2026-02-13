import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
export declare class DepartmentsController {
    private readonly departmentsService;
    constructor(departmentsService: DepartmentsService);
    findAll(includeInactive?: boolean): Promise<{
        success: boolean;
        data: ({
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
        })[];
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        data: {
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
        };
    }>;
    create(dto: CreateDepartmentDto): Promise<{
        success: boolean;
        data: {
            code: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            id: number;
        };
        message: string;
    }>;
    update(id: number, dto: UpdateDepartmentDto): Promise<{
        success: boolean;
        data: {
            code: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            id: number;
        };
        message: string;
    }>;
    remove(id: number): Promise<{
        success: boolean;
        message: string;
    }>;
}
