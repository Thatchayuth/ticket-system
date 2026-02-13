import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export interface JwtPayload {
    sub: number;
    email: string;
    role: string;
}
export interface LoginResponse {
    accessToken: string;
    user: {
        id: number;
        email: string;
        displayName: string;
        role: string;
    };
}
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<any>;
    login(email: string, password: string): Promise<LoginResponse>;
    loginWithLine(lineUserId: string, displayName?: string, pictureUrl?: string): Promise<LoginResponse>;
    validateJwtPayload(payload: JwtPayload): Promise<{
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
}
