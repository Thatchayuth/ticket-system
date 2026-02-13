import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        success: boolean;
        data: import("./auth.service").LoginResponse;
    }>;
    getCurrentUser(user: any): Promise<{
        success: boolean;
        data: {
            id: any;
            email: any;
            displayName: any;
            role: any;
        };
    }>;
    logout(): Promise<{
        success: boolean;
        message: string;
    }>;
    lineLogin(body: {
        lineUserId: string;
        displayName?: string;
        pictureUrl?: string;
    }): Promise<{
        success: boolean;
        data: import("./auth.service").LoginResponse;
    }>;
    checkLineUser(lineUserId: string): Promise<{
        success: boolean;
        exists: boolean;
        data?: undefined;
    } | {
        success: boolean;
        data: import("./auth.service").LoginResponse;
        exists?: undefined;
    }>;
}
