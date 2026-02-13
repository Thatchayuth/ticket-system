import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client, RichMenu } from '@line/bot-sdk';

@Injectable()
export class LineRichMenuService {
  private readonly logger = new Logger(LineRichMenuService.name);
  private client: Client;

  constructor(private configService: ConfigService) {
    this.client = new Client({
      channelAccessToken: this.configService.get<string>('LINE_CHANNEL_ACCESS_TOKEN') || '',
    });
  }

  async createRichMenu(): Promise<string> {
    const richMenu: RichMenu = {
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
    } catch (error) {
      this.logger.error(`Error creating rich menu: ${error}`);
      throw error;
    }
  }

  async setDefaultRichMenu(richMenuId: string): Promise<void> {
    try {
      await this.client.setDefaultRichMenu(richMenuId);
      this.logger.log(`Default rich menu set: ${richMenuId}`);
    } catch (error) {
      this.logger.error(`Error setting default rich menu: ${error}`);
      throw error;
    }
  }

  async uploadRichMenuImage(richMenuId: string, imagePath: string): Promise<void> {
    try {
      const fs = await import('fs');
      const imageBuffer = fs.readFileSync(imagePath);
      await this.client.setRichMenuImage(richMenuId, imageBuffer);
      this.logger.log(`Rich menu image uploaded: ${richMenuId}`);
    } catch (error) {
      this.logger.error(`Error uploading rich menu image: ${error}`);
      throw error;
    }
  }

  async deleteAllRichMenus(): Promise<void> {
    try {
      const richMenus = await this.client.getRichMenuList();
      for (const menu of richMenus) {
        await this.client.deleteRichMenu(menu.richMenuId);
        this.logger.log(`Rich menu deleted: ${menu.richMenuId}`);
      }
    } catch (error) {
      this.logger.error(`Error deleting rich menus: ${error}`);
      throw error;
    }
  }

  async getRichMenuList(): Promise<any[]> {
    try {
      return await this.client.getRichMenuList();
    } catch (error) {
      this.logger.error(`Error getting rich menu list: ${error}`);
      return [];
    }
  }

  // Generate rich menu image (simple version - in production use actual image)
  generateRichMenuImageSVG(): string {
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
}
