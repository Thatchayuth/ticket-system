import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService, JwtPayload } from '../auth.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private authService;
    constructor(configService: ConfigService, authService: AuthService);
    validate(payload: JwtPayload): Promise<{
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
export {};
