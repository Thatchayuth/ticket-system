import { RawBodyRequest } from '@nestjs/common';
import { Request } from 'express';
import { WebhookEvent } from '@line/bot-sdk';
import { LineService } from './line.service';
export declare class LineController {
    private readonly lineService;
    private readonly logger;
    constructor(lineService: LineService);
    handleWebhook(req: RawBodyRequest<Request>, signature: string, body: {
        events: WebhookEvent[];
    }): Promise<{
        success: boolean;
    }>;
    testPush(lineUserId: string): Promise<{
        success: boolean;
        result: any;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        result?: undefined;
    }>;
    testAdminNotify(): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
}
