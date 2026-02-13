"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var LineRichMenuService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineRichMenuService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const bot_sdk_1 = require("@line/bot-sdk");
let LineRichMenuService = LineRichMenuService_1 = class LineRichMenuService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(LineRichMenuService_1.name);
        this.client = new bot_sdk_1.Client({
            channelAccessToken: this.configService.get('LINE_CHANNEL_ACCESS_TOKEN') || '',
        });
    }
    async createRichMenu() {
        const richMenu = {
            size: {
                width: 2500,
                height: 843,
            },
            selected: true,
            name: 'Ticket System Menu',
            chatBarText: '📋 เมนู',
            areas: [
                {
                    bounds: { x: 0, y: 0, width: 833, height: 843 },
                    action: {
                        type: 'postback',
                        data: 'action=new_ticket',
                        displayText: 'แจ้งปัญหาใหม่',
                    },
                },
                {
                    bounds: { x: 833, y: 0, width: 834, height: 843 },
                    action: {
                        type: 'postback',
                        data: 'action=check_status',
                        displayText: 'ตรวจสอบสถานะ',
                    },
                },
                {
                    bounds: { x: 1667, y: 0, width: 833, height: 843 },
                    action: {
                        type: 'message',
                        text: 'เมนู',
                    },
                },
            ],
        };
        try {
            const richMenuId = await this.client.createRichMenu(richMenu);
            this.logger.log(`Rich menu created: ${richMenuId}`);
            return richMenuId;
        }
        catch (error) {
            this.logger.error(`Error creating rich menu: ${error}`);
            throw error;
        }
    }
    async setDefaultRichMenu(richMenuId) {
        try {
            await this.client.setDefaultRichMenu(richMenuId);
            this.logger.log(`Default rich menu set: ${richMenuId}`);
        }
        catch (error) {
            this.logger.error(`Error setting default rich menu: ${error}`);
            throw error;
        }
    }
    async uploadRichMenuImage(richMenuId, imagePath) {
        try {
            const fs = await Promise.resolve().then(() => require('fs'));
            const imageBuffer = fs.readFileSync(imagePath);
            await this.client.setRichMenuImage(richMenuId, imageBuffer);
            this.logger.log(`Rich menu image uploaded: ${richMenuId}`);
        }
        catch (error) {
            this.logger.error(`Error uploading rich menu image: ${error}`);
            throw error;
        }
    }
    async deleteAllRichMenus() {
        try {
            const richMenus = await this.client.getRichMenuList();
            for (const menu of richMenus) {
                await this.client.deleteRichMenu(menu.richMenuId);
                this.logger.log(`Rich menu deleted: ${menu.richMenuId}`);
            }
        }
        catch (error) {
            this.logger.error(`Error deleting rich menus: ${error}`);
            throw error;
        }
    }
    async getRichMenuList() {
        try {
            return await this.client.getRichMenuList();
        }
        catch (error) {
            this.logger.error(`Error getting rich menu list: ${error}`);
            return [];
        }
    }
    generateRichMenuImageSVG() {
        return `
      <svg width="2500" height="843" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="2500" height="843" fill="url(#bg)"/>
        
        <!-- Dividers -->
        <line x1="833" y1="0" x2="833" y2="843" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
        <line x1="1667" y1="0" x2="1667" y2="843" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
        
        <!-- New Ticket -->
        <text x="416" y="380" font-family="Arial" font-size="120" fill="white" text-anchor="middle">🆕</text>
        <text x="416" y="520" font-family="Arial" font-size="60" fill="white" text-anchor="middle">แจ้งปัญหา</text>
        
        <!-- Check Status -->
        <text x="1250" y="380" font-family="Arial" font-size="120" fill="white" text-anchor="middle">📋</text>
        <text x="1250" y="520" font-family="Arial" font-size="60" fill="white" text-anchor="middle">ตรวจสอบสถานะ</text>
        
        <!-- Menu -->
        <text x="2084" y="380" font-family="Arial" font-size="120" fill="white" text-anchor="middle">📱</text>
        <text x="2084" y="520" font-family="Arial" font-size="60" fill="white" text-anchor="middle">เมนู</text>
      </svg>
    `;
    }
};
exports.LineRichMenuService = LineRichMenuService;
exports.LineRichMenuService = LineRichMenuService = LineRichMenuService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], LineRichMenuService);
//# sourceMappingURL=line-rich-menu.service.js.map