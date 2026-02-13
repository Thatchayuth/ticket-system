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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var LineController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineController = void 0;
const common_1 = require("@nestjs/common");
const crypto = require("crypto");
const line_service_1 = require("./line.service");
const public_decorator_1 = require("../auth/decorators/public.decorator");
let LineController = LineController_1 = class LineController {
    constructor(lineService) {
        this.lineService = lineService;
        this.logger = new common_1.Logger(LineController_1.name);
    }
    async handleWebhook(req, signature, body) {
        const channelSecret = this.lineService.getChannelSecret();
        const rawBody = req.rawBody;
        if (!rawBody) {
            this.logger.error('Raw body is not available');
            throw new common_1.UnauthorizedException('Invalid request');
        }
        const expectedSignature = crypto
            .createHmac('SHA256', channelSecret)
            .update(rawBody)
            .digest('base64');
        if (signature !== expectedSignature) {
            this.logger.error('Invalid signature');
            throw new common_1.UnauthorizedException('Invalid signature');
        }
        if (body.events && body.events.length > 0) {
            this.logger.log(`Received ${body.events.length} events`);
            await this.lineService.handleWebhook(body.events);
        }
        return { success: true };
    }
    async testPush(lineUserId) {
        this.logger.log(`Testing push to: ${lineUserId}`);
        try {
            const result = await this.lineService.testPushMessage(lineUserId);
            return { success: true, result };
        }
        catch (error) {
            this.logger.error(`Push failed: ${error}`);
            return { success: false, error: error.message };
        }
    }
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
        }
        catch (error) {
            this.logger.error(`Admin notify failed: ${error}`);
            return { success: false, error: error.message };
        }
    }
};
exports.LineController = LineController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('webhook'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('x-line-signature')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], LineController.prototype, "handleWebhook", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('test-push/:lineUserId'),
    __param(0, (0, common_1.Param)('lineUserId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LineController.prototype, "testPush", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('test-admin-notify'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LineController.prototype, "testAdminNotify", null);
exports.LineController = LineController = LineController_1 = __decorate([
    (0, common_1.Controller)('line'),
    __metadata("design:paramtypes", [line_service_1.LineService])
], LineController);
//# sourceMappingURL=line.controller.js.map