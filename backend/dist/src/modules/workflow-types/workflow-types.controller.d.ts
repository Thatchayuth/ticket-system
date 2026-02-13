import { WorkflowTypesService } from './workflow-types.service';
import { CreateWorkflowTypeDto } from './dto/create-workflow-type.dto';
import { UpdateWorkflowTypeDto } from './dto/update-workflow-type.dto';
export declare class WorkflowTypesController {
    private readonly workflowTypesService;
    constructor(workflowTypesService: WorkflowTypesService);
    findAll(includeInactive?: boolean): Promise<{
        success: boolean;
        data: ({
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
        })[];
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        data: {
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
        };
    }>;
    create(dto: CreateWorkflowTypeDto): Promise<{
        success: boolean;
        data: {
            code: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            id: number;
        };
        message: string;
    }>;
    update(id: number, dto: UpdateWorkflowTypeDto): Promise<{
        success: boolean;
        data: {
            code: string;
            name: string;
            description: string | null;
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
