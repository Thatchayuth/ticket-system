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
var LineService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const bot_sdk_1 = require("@line/bot-sdk");
const prisma_service_1 = require("../../prisma/prisma.service");
const tickets_service_1 = require("../tickets/tickets.service");
const users_service_1 = require("../users/users.service");
const categories_service_1 = require("../categories/categories.service");
const line_flex_message_service_1 = require("./line-flex-message.service");
const events_gateway_1 = require("../../gateways/events.gateway");
let LineService = LineService_1 = class LineService {
    constructor(configService, prisma, ticketsService, usersService, categoriesService, flexMessageService, eventsGateway) {
        this.configService = configService;
        this.prisma = prisma;
        this.ticketsService = ticketsService;
        this.usersService = usersService;
        this.categoriesService = categoriesService;
        this.flexMessageService = flexMessageService;
        this.eventsGateway = eventsGateway;
        this.logger = new common_1.Logger(LineService_1.name);
        this.sessions = new Map();
    }
    onModuleInit() {
        const config = {
            channelAccessToken: this.configService.get('LINE_CHANNEL_ACCESS_TOKEN') || '',
        };
        this.client = new bot_sdk_1.Client(config);
        this.logger.log('LINE Bot client initialized');
    }
    getChannelSecret() {
        return this.configService.get('LINE_CHANNEL_SECRET') || '';
    }
    async handleWebhook(events) {
        for (const event of events) {
            try {
                await this.handleEvent(event);
            }
            catch (error) {
                this.logger.error(`Error handling event: ${error}`);
            }
        }
    }
    async handleEvent(event) {
        const userId = event.source.userId;
        if (!userId)
            return;
        switch (event.type) {
            case 'follow':
                await this.handleFollow(userId, event.replyToken);
                break;
            case 'message':
                await this.handleMessage(event);
                break;
            case 'postback':
                await this.handlePostback(userId, event.postback.data, event.replyToken);
                break;
            default:
                this.logger.log(`Unhandled event type: ${event.type}`);
        }
    }
    async handleFollow(userId, replyToken) {
        let user = await this.usersService.findByLineUserId(userId);
        if (!user) {
            try {
                const profile = await this.client.getProfile(userId);
                user = await this.usersService.createOrUpdateLineUser(userId, profile.displayName);
            }
            catch (error) {
                this.logger.error(`Error getting profile: ${error}`);
            }
        }
        await this.client.replyMessage(replyToken, this.flexMessageService.createWelcomeMessage());
    }
    async handleMessage(event) {
        const userId = event.source.userId;
        const replyToken = event.replyToken;
        switch (event.message.type) {
            case 'text':
                await this.handleTextMessage(userId, event.message.text, replyToken);
                break;
            case 'image':
                await this.handleImageMessage(userId, event.message.id, replyToken);
                break;
            default:
                await this.replyText(replyToken, 'ขออภัย รองรับเฉพาะข้อความและรูปภาพเท่านั้น');
        }
    }
    async handleTextMessage(userId, text, replyToken) {
        const session = this.sessions.get(userId);
        const lowerText = text.toLowerCase().trim();
        if (lowerText === 'แจ้งปัญหา' || lowerText === 'new' || lowerText === 'สร้างticket') {
            await this.startNewTicket(userId, replyToken);
            return;
        }
        if (lowerText === 'สถานะ' || lowerText === 'status' || lowerText === 'ตรวจสอบ') {
            await this.showUserTickets(userId, replyToken);
            return;
        }
        if (lowerText === 'ยกเลิก' || lowerText === 'cancel') {
            this.sessions.delete(userId);
            await this.replyText(replyToken, 'ยกเลิกแล้ว พิมพ์ "แจ้งปัญหา" เพื่อเริ่มใหม่');
            return;
        }
        if (lowerText === 'เมนู' || lowerText === 'menu' || lowerText === 'help') {
            await this.client.replyMessage(replyToken, this.flexMessageService.createMenuMessage());
            return;
        }
        if (session) {
            await this.handleSessionStep(userId, text, replyToken, session);
        }
        else {
            await this.client.replyMessage(replyToken, this.flexMessageService.createMenuMessage());
        }
    }
    async handleSessionStep(userId, text, replyToken, session) {
        switch (session.step) {
            case 'subject':
                session.subject = text;
                session.step = 'description';
                this.sessions.set(userId, session);
                await this.replyText(replyToken, `📝 หัวข้อ: ${text}\n\nกรุณาอธิบายรายละเอียดของปัญหา\n(พิมพ์ "ยกเลิก" เพื่อยกเลิก)`);
                break;
            case 'description':
                session.description = text;
                session.step = 'image';
                this.sessions.set(userId, session);
                await this.client.replyMessage(replyToken, this.flexMessageService.createImagePromptMessage());
                break;
            case 'image':
                if (text.toLowerCase() === 'ข้าม' || text.toLowerCase() === 'skip' || text === 'ไม่มี') {
                    session.step = 'confirm';
                    this.sessions.set(userId, session);
                    await this.client.replyMessage(replyToken, this.flexMessageService.createConfirmTicketMessage(session));
                }
                else {
                    await this.replyText(replyToken, 'กรุณาส่งรูปภาพ หรือพิมพ์ "ข้าม" เพื่อข้ามขั้นตอนนี้');
                }
                break;
            default:
                await this.replyText(replyToken, 'พิมพ์ "แจ้งปัญหา" เพื่อเริ่มสร้าง Ticket ใหม่');
        }
    }
    async handleImageMessage(userId, messageId, replyToken) {
        const session = this.sessions.get(userId);
        if (!session || session.step !== 'image') {
            await this.replyText(replyToken, 'หากต้องการแนบรูปภาพ กรุณาสร้าง Ticket ก่อน\nพิมพ์ "แจ้งปัญหา" เพื่อเริ่มต้น');
            return;
        }
        try {
            const stream = await this.client.getMessageContent(messageId);
            const chunks = [];
            for await (const chunk of stream) {
                chunks.push(chunk);
            }
            const buffer = Buffer.concat(chunks);
            const base64Image = buffer.toString('base64');
            const imageUrl = `data:image/jpeg;base64,${base64Image}`;
            if (!session.images) {
                session.images = [];
            }
            session.images.push(imageUrl);
            if (session.images.length >= 3) {
                session.step = 'confirm';
                this.sessions.set(userId, session);
                await this.client.replyMessage(replyToken, this.flexMessageService.createConfirmTicketMessage(session));
            }
            else {
                await this.client.replyMessage(replyToken, this.flexMessageService.createImageReceivedMessage(session.images.length));
            }
        }
        catch (error) {
            this.logger.error(`Error handling image: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการรับรูปภาพ กรุณาลองใหม่');
        }
    }
    async handlePostback(userId, data, replyToken) {
        const params = new URLSearchParams(data);
        const action = params.get('action');
        switch (action) {
            case 'new_ticket':
                await this.startNewTicket(userId, replyToken);
                break;
            case 'select_category':
                const categoryId = parseInt(params.get('categoryId') || '0');
                const categoryName = params.get('categoryName') || '';
                await this.selectCategory(userId, categoryId, categoryName, replyToken);
                break;
            case 'check_status':
                await this.showUserTickets(userId, replyToken);
                break;
            case 'ticket_detail':
                const ticketId = parseInt(params.get('ticketId') || '0');
                await this.showTicketDetail(userId, ticketId, replyToken);
                break;
            case 'cancel_ticket':
                const cancelTicketId = parseInt(params.get('ticketId') || '0');
                await this.cancelTicket(userId, cancelTicketId, replyToken);
                break;
            case 'confirm_create':
                await this.createTicketFromSession(userId, replyToken);
                break;
            case 'skip_image':
                await this.skipImageStep(userId, replyToken);
                break;
            case 'cancel':
                this.sessions.delete(userId);
                await this.replyText(replyToken, 'ยกเลิกแล้ว\nพิมพ์ "แจ้งปัญหา" เพื่อเริ่มใหม่');
                break;
            case 'admin_assign':
                await this.handleAdminAssign(userId, params.get('ticketId'), replyToken);
                break;
            case 'admin_do_assign':
                await this.handleAdminDoAssign(userId, params.get('ticketId'), params.get('techId'), params.get('techName'), replyToken);
                break;
            case 'admin_change_status':
                await this.handleAdminChangeStatus(userId, params.get('ticketId'), params.get('status'), replyToken);
                break;
            case 'admin_status_menu':
                await this.handleAdminStatusMenu(userId, params.get('ticketId'), replyToken);
                break;
            case 'manager_approve':
                await this.handleManagerApprove(userId, params.get('ticketId'), replyToken);
                break;
            case 'manager_reject':
                await this.handleManagerReject(userId, params.get('ticketId'), replyToken);
                break;
            case 'manager_reject_reason':
                await this.handleManagerRejectWithReason(userId, params.get('ticketId'), params.get('reason'), replyToken);
                break;
            default:
                this.logger.log(`Unknown postback action: ${action}`);
        }
    }
    async startNewTicket(userId, replyToken) {
        const categories = await this.categoriesService.findAll();
        this.sessions.set(userId, { step: 'category' });
        await this.client.replyMessage(replyToken, this.flexMessageService.createCategorySelectMessage(categories));
    }
    async selectCategory(userId, categoryId, categoryName, replyToken) {
        const session = this.sessions.get(userId) || { step: 'category' };
        session.categoryId = categoryId;
        session.categoryName = categoryName;
        session.step = 'subject';
        this.sessions.set(userId, session);
        await this.replyText(replyToken, `📂 หมวดหมู่: ${categoryName}\n\nกรุณาพิมพ์หัวข้อปัญหาที่ต้องการแจ้ง\n(พิมพ์ "ยกเลิก" เพื่อยกเลิก)`);
    }
    async skipImageStep(userId, replyToken) {
        const session = this.sessions.get(userId);
        if (!session) {
            await this.replyText(replyToken, 'พิมพ์ "แจ้งปัญหา" เพื่อเริ่มสร้าง Ticket ใหม่');
            return;
        }
        session.step = 'confirm';
        this.sessions.set(userId, session);
        await this.client.replyMessage(replyToken, this.flexMessageService.createConfirmTicketMessage(session));
    }
    async createTicketFromSession(userId, replyToken) {
        const session = this.sessions.get(userId);
        if (!session || !session.categoryId || !session.subject || !session.description) {
            await this.replyText(replyToken, 'ข้อมูลไม่ครบ กรุณาเริ่มใหม่โดยพิมพ์ "แจ้งปัญหา"');
            this.sessions.delete(userId);
            return;
        }
        try {
            let user = await this.usersService.findByLineUserId(userId);
            if (!user) {
                const profile = await this.client.getProfile(userId);
                user = await this.usersService.createOrUpdateLineUser(userId, profile.displayName);
            }
            const ticket = await this.ticketsService.create({
                lineUserId: userId,
                userName: user.displayName,
                categoryId: session.categoryId,
                subject: session.subject,
                description: session.description,
                images: session.images,
            });
            this.sessions.delete(userId);
            await this.client.replyMessage(replyToken, this.flexMessageService.createTicketCreatedMessage(ticket));
        }
        catch (error) {
            this.logger.error(`Error creating ticket: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการสร้าง Ticket กรุณาลองใหม่');
        }
    }
    async showUserTickets(userId, replyToken) {
        try {
            const user = await this.usersService.findByLineUserId(userId);
            if (!user) {
                await this.replyText(replyToken, 'ไม่พบข้อมูลผู้ใช้\nกรุณาแจ้งปัญหาครั้งแรกเพื่อลงทะเบียน');
                return;
            }
            const { tickets } = await this.ticketsService.findByCreator(userId, 5);
            if (tickets.length === 0) {
                await this.replyText(replyToken, 'คุณยังไม่มี Ticket\nพิมพ์ "แจ้งปัญหา" เพื่อสร้างใหม่');
                return;
            }
            await this.client.replyMessage(replyToken, this.flexMessageService.createTicketListMessage(tickets));
        }
        catch (error) {
            this.logger.error(`Error showing tickets: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
        }
    }
    async showTicketDetail(userId, ticketId, replyToken) {
        try {
            const ticket = await this.ticketsService.findOne(ticketId);
            await this.client.replyMessage(replyToken, this.flexMessageService.createTicketDetailMessage(ticket));
        }
        catch (error) {
            this.logger.error(`Error showing ticket detail: ${error}`);
            await this.replyText(replyToken, 'ไม่พบ Ticket ที่ต้องการ');
        }
    }
    async cancelTicket(userId, ticketId, replyToken) {
        try {
            const user = await this.usersService.findByLineUserId(userId);
            if (!user) {
                await this.replyText(replyToken, 'ไม่พบข้อมูลผู้ใช้');
                return;
            }
            await this.ticketsService.cancel(ticketId, user.id);
            await this.replyText(replyToken, `✅ ยกเลิก Ticket #${ticketId} เรียบร้อยแล้ว`);
        }
        catch (error) {
            this.logger.error(`Error canceling ticket: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการยกเลิก กรุณาลองใหม่');
        }
    }
    async pushTicketStatusUpdate(lineUserId, ticket) {
        try {
            await this.client.pushMessage(lineUserId, this.flexMessageService.createStatusUpdateMessage(ticket));
        }
        catch (error) {
            this.logger.error(`Error pushing status update: ${error}`);
        }
    }
    async pushTicketAssigned(lineUserId, ticket, technicianName) {
        try {
            await this.client.pushMessage(lineUserId, this.flexMessageService.createAssignedMessage(ticket, technicianName));
        }
        catch (error) {
            this.logger.error(`Error pushing assigned notification: ${error}`);
        }
    }
    async pushTicketCompleted(lineUserId, ticket) {
        try {
            await this.client.pushMessage(lineUserId, this.flexMessageService.createCompletedMessage(ticket));
        }
        catch (error) {
            this.logger.error(`Error pushing completed notification: ${error}`);
        }
    }
    async notifyAdminsNewTicket(ticket) {
        try {
            this.logger.log(`notifyAdminsNewTicket called for ticket #${ticket.id}`);
            const admins = await this.usersService.findAdminsWithLineUserId();
            this.logger.log(`Found ${admins.length} admins with LINE userId`);
            const webUrl = this.configService.get('WEB_URL') || 'http://localhost:4200';
            for (const admin of admins) {
                this.logger.log(`Processing admin: ${admin.displayName} (${admin.lineUserId})`);
                if (admin.lineUserId) {
                    try {
                        await this.client.pushMessage(admin.lineUserId, this.flexMessageService.createAdminNewTicketNotification(ticket, webUrl, admin.lineUserId));
                        this.logger.log(`Notified admin ${admin.displayName} about new ticket #${ticket.id}`);
                    }
                    catch (err) {
                        this.logger.error(`Error notifying admin ${admin.id}: ${err}`);
                    }
                }
            }
        }
        catch (error) {
            this.logger.error(`Error notifying admins: ${error}`);
        }
    }
    async handleAdminAssign(userId, ticketIdStr, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId) {
            await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || user.role !== 'admin') {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
            return;
        }
        try {
            const ticket = await this.ticketsService.findOne(ticketId);
            const technicians = await this.usersService.findTechnicians();
            await this.client.replyMessage(replyToken, this.flexMessageService.createTechnicianSelectMessage(ticket, technicians));
        }
        catch (error) {
            this.logger.error(`Error showing technician list: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
        }
    }
    async handleAdminDoAssign(userId, ticketIdStr, techIdStr, techName, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        const techId = parseInt(techIdStr || '0');
        if (!ticketId || !techId) {
            await this.replyText(replyToken, 'ข้อมูลไม่ครบ');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || user.role !== 'admin') {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
            return;
        }
        try {
            await this.ticketsService.assign(ticketId, { assignedTo: techId }, user.id);
            await this.replyText(replyToken, `✅ มอบหมาย Ticket #${ticketId} ให้ ${decodeURIComponent(techName || 'ช่าง')} เรียบร้อยแล้ว`);
        }
        catch (error) {
            this.logger.error(`Error assigning ticket: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการมอบหมาย กรุณาลองใหม่');
        }
    }
    async handleAdminChangeStatus(userId, ticketIdStr, status, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId || !status) {
            await this.replyText(replyToken, 'ข้อมูลไม่ครบ');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || user.role !== 'admin') {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
            return;
        }
        try {
            await this.ticketsService.updateStatus(ticketId, { status }, user.id);
            const statusLabel = status === 'in_progress' ? 'กำลังดำเนินการ' :
                status === 'resolved' ? 'เสร็จสิ้น' : status;
            await this.replyText(replyToken, `✅ เปลี่ยนสถานะ Ticket #${ticketId} เป็น "${statusLabel}" เรียบร้อยแล้ว`);
        }
        catch (error) {
            this.logger.error(`Error changing status: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการเปลี่ยนสถานะ กรุณาลองใหม่');
        }
    }
    async handleAdminStatusMenu(userId, ticketIdStr, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId) {
            await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || user.role !== 'admin') {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
            return;
        }
        try {
            const ticket = await this.ticketsService.findOne(ticketId);
            await this.client.replyMessage(replyToken, this.flexMessageService.createAdminStatusChangeMessage(ticket));
        }
        catch (error) {
            this.logger.error(`Error showing status menu: ${error}`);
            await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
        }
    }
    async handleManagerApprove(userId, ticketIdStr, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId) {
            await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || !['manager', 'admin'].includes(user.role)) {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์อนุมัติ');
            return;
        }
        try {
            await this.ticketsService.approveTicket(ticketId, user.id);
            await this.replyText(replyToken, `✅ อนุมัติ Ticket #${ticketId} เรียบร้อยแล้ว\nTicket จะถูกส่งต่อไปยัง Admin`);
        }
        catch (error) {
            this.logger.error(`Error approving ticket: ${error}`);
            await this.replyText(replyToken, error.message || 'เกิดข้อผิดพลาดในการอนุมัติ');
        }
    }
    async handleManagerReject(userId, ticketIdStr, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId) {
            await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || !['manager', 'admin'].includes(user.role)) {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ปฏิเสธ');
            return;
        }
        await this.client.replyMessage(replyToken, this.flexMessageService.createRejectReasonMessage(ticketId));
    }
    async handleManagerRejectWithReason(userId, ticketIdStr, reason, replyToken) {
        const ticketId = parseInt(ticketIdStr || '0');
        if (!ticketId || !reason) {
            await this.replyText(replyToken, 'ข้อมูลไม่ครบ');
            return;
        }
        const user = await this.usersService.findByLineUserId(userId);
        if (!user || !['manager', 'admin'].includes(user.role)) {
            await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ปฏิเสธ');
            return;
        }
        try {
            await this.ticketsService.rejectTicket(ticketId, user.id, decodeURIComponent(reason));
            await this.replyText(replyToken, `❌ ปฏิเสธ Ticket #${ticketId} เรียบร้อยแล้ว\nเหตุผล: ${decodeURIComponent(reason)}`);
        }
        catch (error) {
            this.logger.error(`Error rejecting ticket: ${error}`);
            await this.replyText(replyToken, error.message || 'เกิดข้อผิดพลาดในการปฏิเสธ');
        }
    }
    async testPushMessage(lineUserId) {
        this.logger.log(`Testing push message to: ${lineUserId}`);
        const message = {
            type: 'text',
            text: '🧪 Test push notification จากระบบ Ticket',
        };
        return this.client.pushMessage(lineUserId, message);
    }
    async pushManagerApprovalRequest(lineUserId, ticket) {
        try {
            const webUrl = this.configService.get('WEB_URL') || 'http://localhost:4200';
            await this.client.pushMessage(lineUserId, this.flexMessageService.createManagerApprovalRequestMessage(ticket, webUrl, lineUserId));
            this.logger.log(`Sent approval request to manager (${lineUserId}) for ticket ${ticket.ticketNo}`);
        }
        catch (error) {
            this.logger.error(`Error pushing approval request: ${error}`);
        }
    }
    async pushTicketApprovalResult(lineUserId, ticket, result, reason) {
        try {
            await this.client.pushMessage(lineUserId, this.flexMessageService.createApprovalResultMessage(ticket, result, reason));
        }
        catch (error) {
            this.logger.error(`Error pushing approval result: ${error}`);
        }
    }
    async replyText(replyToken, text) {
        const message = {
            type: 'text',
            text,
        };
        return this.client.replyMessage(replyToken, message);
    }
};
exports.LineService = LineService;
exports.LineService = LineService = LineService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)((0, common_1.forwardRef)(() => tickets_service_1.TicketsService))),
    __metadata("design:paramtypes", [config_1.ConfigService,
        prisma_service_1.PrismaService,
        tickets_service_1.TicketsService,
        users_service_1.UsersService,
        categories_service_1.CategoriesService,
        line_flex_message_service_1.LineFlexMessageService,
        events_gateway_1.EventsGateway])
], LineService);
//# sourceMappingURL=line.service.js.map