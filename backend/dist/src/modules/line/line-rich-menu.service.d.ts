import { ConfigService } from '@nestjs/config';
export declare class LineRichMenuService {
    private configService;
    private readonly logger;
    private client;
    constructor(configService: ConfigService);
    createRichMenu(): Promise<string>;
    setDefaultRichMenu(richMenuId: string): Promise<void>;
    uploadRichMenuImage(richMenuId: string, imagePath: string): Promise<void>;
    deleteAllRichMenus(): Promise<void>;
    getRichMenuList(): Promise<any[]>;
    generateRichMenuImageSVG(): string;
}
