import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(role?: string): Promise<{
        success: boolean;
        data: {
            id: number;
            lineUserId: string | null;
            displayName: string;
            email: string | null;
            role: string;
            departmentId: number | null;
            isActive: boolean;
            createdAt: Date;
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
        }[];
    }>;
    findTechnicians(): Promise<{
        success: boolean;
        data: {
            id: number;
            displayName: string;
            email: string | null;
        }[];
    }>;
    findManagers(departmentId?: string): Promise<{
        success: boolean;
        data: {
            id: number;
            lineUserId: string | null;
            displayName: string;
            email: string | null;
            departmentId: number | null;
        }[];
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        data: {
            id: number;
            lineUserId: string | null;
            displayName: string;
            email: string | null;
            role: string;
            departmentId: number | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
        };
    }>;
    create(createUserDto: CreateUserDto): Promise<{
        success: boolean;
        data: {
            id: number;
            lineUserId: string | null;
            displayName: string;
            email: string | null;
            role: string;
            departmentId: number | null;
            isActive: boolean;
            createdAt: Date;
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
        };
        message: string;
    }>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        success: boolean;
        data: {
            id: number;
            lineUserId: string | null;
            displayName: string;
            email: string | null;
            role: string;
            departmentId: number | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            department: {
                id: number;
                isActive: boolean;
                createdAt: Date;
                name: string;
                code: string;
            } | null;
        };
        message: string;
    }>;
    remove(id: number): Promise<{
        success: boolean;
        message: string;
    }>;
}
