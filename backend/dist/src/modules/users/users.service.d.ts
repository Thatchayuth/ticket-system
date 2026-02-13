import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { EventsGateway } from '../../gateways/events.gateway';
export declare class UsersService {
    private prisma;
    private eventsGateway;
    constructor(prisma: PrismaService, eventsGateway: EventsGateway);
    findAll(role?: string): Promise<{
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
    }[]>;
    findOne(id: number): Promise<{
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
    }>;
    findByEmail(email: string): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        email: string | null;
        password: string | null;
        role: string;
        departmentId: number | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findByLineUserId(lineUserId: string): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        email: string | null;
        password: string | null;
        role: string;
        departmentId: number | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findTechnicians(): Promise<{
        id: number;
        displayName: string;
        email: string | null;
    }[]>;
    create(createUserDto: CreateUserDto): Promise<{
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
    }>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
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
    }>;
    remove(id: number): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        email: string | null;
        password: string | null;
        role: string;
        departmentId: number | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    private readonly userEmitSelect;
    createOrUpdateLineUser(lineUserId: string, displayName: string): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        email: string | null;
        password: string | null;
        role: string;
        departmentId: number | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAdminsWithLineUserId(): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
    }[]>;
    findManagersByDepartment(departmentId: number): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        email: string | null;
        departmentId: number | null;
    }[]>;
    findManagersWithLineUserId(departmentId?: number): Promise<{
        id: number;
        lineUserId: string | null;
        displayName: string;
        departmentId: number | null;
    }[]>;
}
