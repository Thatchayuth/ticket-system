import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(includeInactive?: boolean): Promise<{
        success: boolean;
        data: ({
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
        })[];
    }>;
    getStats(): Promise<{
        success: boolean;
        data: {
            id: number;
            name: string;
            color: string;
            icon: string;
            ticketCount: number;
        }[];
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        data: {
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
        };
    }>;
    create(createCategoryDto: CreateCategoryDto): Promise<{
        success: boolean;
        data: {
            name: string;
            isActive: boolean;
            createdAt: Date;
            id: number;
            color: string;
            icon: string;
            workflowTypeId: number | null;
        };
        message: string;
    }>;
    update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<{
        success: boolean;
        data: {
            name: string;
            isActive: boolean;
            createdAt: Date;
            id: number;
            color: string;
            icon: string;
            workflowTypeId: number | null;
        };
        message: string;
    }>;
    remove(id: number): Promise<{
        success: boolean;
        message: string;
    }>;
}
