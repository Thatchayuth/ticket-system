import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Headers,
  HttpCode,
  HttpStatus,
  RawBodyRequest,
  Req,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';
import * as crypto from 'crypto';
import { WebhookEvent } from '@line/bot-sdk';
import { LineService } from './line.service';
import { Public } from '../auth/decorators/public.decorator';

@Controller('line')
export class LineController {
  private readonly logger = new Logger(LineController.name);

  constructor(private readonly lineService: LineService) {}

  @Public()
  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('x-line-signature') signature: string,
    @Body() body: { events: WebhookEvent[] },
  ): Promise<{ success: boolean }> {
    // Verify signature
    const channelSecret = this.lineService.getChannelSecret();
    const rawBody = req.rawBody;

    if (!rawBody) {
      this.logger.error('Raw body is not available');
      throw new UnauthorizedException('Invalid request');
    }

    const expectedSignature = crypto
      .createHmac('SHA256', channelSecret)
      .update(rawBody)
      .digest('base64');

    if (signature !== expectedSignature) {
      this.logger.error('Invalid signature');
      throw new UnauthorizedException('Invalid signature');
    }

    // Process events
    if (body.events && body.events.length > 0) {
      this.logger.log(`Received ${body.events.length} events`);
      await this.lineService.handleWebhook(body.events);
    }

    return { success: true };
  }

  @Public()
  @Get('test-push/:lineUserId')
  async testPush(@Param('lineUserId') lineUserId: string) {
    this.logger.log(`Testing push to: ${lineUserId}`);
    try {
      const result = await this.lineService.testPushMessage(lineUserId);
      return { success: true, result };
    } catch (error) {
      this.logger.error(`Push failed: ${error}`);
      return { success: false, error: error.message };
    }
  }

  @Public()
  @Get('test-admin-notify')
  async testAdminNotify() {
    this.logger.log('Testing admin notification');
    try {
      const ticket = {
        id: 999,
        ticketNo: 'TEST-001',
        subject: 'Test Notification',
        description: 'This is a test notification',
        category: { name: 'Test Category' },
        userName: 'Test User',
        priority: 'high',
      };
      await this.lineService.notifyAdminsNewTicket(ticket);
      return { success: true, message: 'Admin notification sent' };
    } catch (error) {
      this.logger.error(`Admin notify failed: ${error}`);
      return { success: false, error: error.message };
    }
  }
}
