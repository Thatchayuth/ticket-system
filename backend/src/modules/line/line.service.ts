import { Injectable, Logger, OnModuleInit, Inject, forwardRef } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  Client,
  ClientConfig,
  WebhookEvent,
  TextMessage,
  FlexMessage,
  MessageAPIResponseBase,
} from '@line/bot-sdk';
import { PrismaService } from '../../prisma/prisma.service';
import { TicketsService } from '../tickets/tickets.service';
import { UsersService } from '../users/users.service';
import { CategoriesService } from '../categories/categories.service';
import { LineFlexMessageService } from './line-flex-message.service';
import { EventsGateway } from '../../gateways/events.gateway';

interface TicketSession {
  step: 'category' | 'subject' | 'description' | 'image' | 'confirm';
  categoryId?: number;
  categoryName?: string;
  subject?: string;
  description?: string;
  images?: string[];
}

@Injectable()
export class LineService implements OnModuleInit {
  private readonly logger = new Logger(LineService.name);
  private client: Client;
  private sessions: Map<string, TicketSession> = new Map();

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
    @Inject(forwardRef(() => TicketsService))
    private ticketsService: TicketsService,
    private usersService: UsersService,
    private categoriesService: CategoriesService,
    private flexMessageService: LineFlexMessageService,
    private eventsGateway: EventsGateway,
  ) {}

  onModuleInit() {
    const config: ClientConfig = {
      channelAccessToken: this.configService.get<string>('LINE_CHANNEL_ACCESS_TOKEN') || '',
    };
    this.client = new Client(config);
    this.logger.log('LINE Bot client initialized');
  }

  getChannelSecret(): string {
    return this.configService.get<string>('LINE_CHANNEL_SECRET') || '';
  }

  async handleWebhook(events: WebhookEvent[]): Promise<void> {
    for (const event of events) {
      try {
        await this.handleEvent(event);
      } catch (error) {
        this.logger.error(`Error handling event: ${error}`);
      }
    }
  }

  private async handleEvent(event: WebhookEvent): Promise<void> {
    const userId = event.source.userId;
    if (!userId) return;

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

  private async handleFollow(userId: string, replyToken: string): Promise<void> {
    // Get or create user
    let user = await this.usersService.findByLineUserId(userId);
    
    if (!user) {
      try {
        const profile = await this.client.getProfile(userId);
        user = await this.usersService.createOrUpdateLineUser(
          userId,
          profile.displayName,
        );
      } catch (error) {
        this.logger.error(`Error getting profile: ${error}`);
      }
    }

    // Send welcome message
    await this.client.replyMessage(replyToken, this.flexMessageService.createWelcomeMessage());
  }

  private async handleMessage(event: WebhookEvent & { type: 'message' }): Promise<void> {
    const userId = event.source.userId!;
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

  private async handleTextMessage(userId: string, text: string, replyToken: string): Promise<void> {
    const session = this.sessions.get(userId);
    const lowerText = text.toLowerCase().trim();

    // Check for quick commands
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

    // Handle session flow
    if (session) {
      await this.handleSessionStep(userId, text, replyToken, session);
    } else {
      // No session - show menu
      await this.client.replyMessage(replyToken, this.flexMessageService.createMenuMessage());
    }
  }

  private async handleSessionStep(
    userId: string,
    text: string,
    replyToken: string,
    session: TicketSession,
  ): Promise<void> {
    switch (session.step) {
      case 'subject':
        session.subject = text;
        session.step = 'description';
        this.sessions.set(userId, session);
        await this.replyText(
          replyToken,
          `📝 หัวข้อ: ${text}\n\nกรุณาอธิบายรายละเอียดของปัญหา\n(พิมพ์ "ยกเลิก" เพื่อยกเลิก)`,
        );
        break;

      case 'description':
        session.description = text;
        session.step = 'image';
        this.sessions.set(userId, session);
        await this.client.replyMessage(
          replyToken,
          this.flexMessageService.createImagePromptMessage(),
        );
        break;

      case 'image':
        // User typed text instead of sending image - skip image
        if (text.toLowerCase() === 'ข้าม' || text.toLowerCase() === 'skip' || text === 'ไม่มี') {
          session.step = 'confirm';
          this.sessions.set(userId, session);
          await this.client.replyMessage(
            replyToken,
            this.flexMessageService.createConfirmTicketMessage(session),
          );
        } else {
          await this.replyText(
            replyToken,
            'กรุณาส่งรูปภาพ หรือพิมพ์ "ข้าม" เพื่อข้ามขั้นตอนนี้',
          );
        }
        break;

      default:
        await this.replyText(replyToken, 'พิมพ์ "แจ้งปัญหา" เพื่อเริ่มสร้าง Ticket ใหม่');
    }
  }

  private async handleImageMessage(
    userId: string,
    messageId: string,
    replyToken: string,
  ): Promise<void> {
    const session = this.sessions.get(userId);

    if (!session || session.step !== 'image') {
      await this.replyText(
        replyToken,
        'หากต้องการแนบรูปภาพ กรุณาสร้าง Ticket ก่อน\nพิมพ์ "แจ้งปัญหา" เพื่อเริ่มต้น',
      );
      return;
    }

    try {
      // Get image content from LINE
      const stream = await this.client.getMessageContent(messageId);
      const chunks: Buffer[] = [];
      
      for await (const chunk of stream) {
        chunks.push(chunk as Buffer);
      }
      
      const buffer = Buffer.concat(chunks);
      const base64Image = buffer.toString('base64');
      const imageUrl = `data:image/jpeg;base64,${base64Image}`;

      if (!session.images) {
        session.images = [];
      }
      session.images.push(imageUrl);

      if (session.images.length >= 3) {
        // Max 3 images
        session.step = 'confirm';
        this.sessions.set(userId, session);
        await this.client.replyMessage(
          replyToken,
          this.flexMessageService.createConfirmTicketMessage(session),
        );
      } else {
        await this.client.replyMessage(
          replyToken,
          this.flexMessageService.createImageReceivedMessage(session.images.length),
        );
      }
    } catch (error) {
      this.logger.error(`Error handling image: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการรับรูปภาพ กรุณาลองใหม่');
    }
  }

  private async handlePostback(userId: string, data: string, replyToken: string): Promise<void> {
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

      // Admin actions
      case 'admin_assign':
        await this.handleAdminAssign(userId, params.get('ticketId'), replyToken);
        break;

      case 'admin_do_assign':
        await this.handleAdminDoAssign(
          userId,
          params.get('ticketId'),
          params.get('techId'),
          params.get('techName'),
          replyToken
        );
        break;

      case 'admin_change_status':
        await this.handleAdminChangeStatus(
          userId,
          params.get('ticketId'),
          params.get('status'),
          replyToken
        );
        break;

      case 'admin_status_menu':
        await this.handleAdminStatusMenu(userId, params.get('ticketId'), replyToken);
        break;

      // Manager actions (WR approval)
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

  private async startNewTicket(userId: string, replyToken: string): Promise<void> {
    // Get categories
    const categories = await this.categoriesService.findAll();
    
    // Initialize session
    this.sessions.set(userId, { step: 'category' });

    await this.client.replyMessage(
      replyToken,
      this.flexMessageService.createCategorySelectMessage(categories),
    );
  }

  private async selectCategory(
    userId: string,
    categoryId: number,
    categoryName: string,
    replyToken: string,
  ): Promise<void> {
    const session = this.sessions.get(userId) || { step: 'category' };
    session.categoryId = categoryId;
    session.categoryName = categoryName;
    session.step = 'subject';
    this.sessions.set(userId, session);

    await this.replyText(
      replyToken,
      `📂 หมวดหมู่: ${categoryName}\n\nกรุณาพิมพ์หัวข้อปัญหาที่ต้องการแจ้ง\n(พิมพ์ "ยกเลิก" เพื่อยกเลิก)`,
    );
  }

  private async skipImageStep(userId: string, replyToken: string): Promise<void> {
    const session = this.sessions.get(userId);
    if (!session) {
      await this.replyText(replyToken, 'พิมพ์ "แจ้งปัญหา" เพื่อเริ่มสร้าง Ticket ใหม่');
      return;
    }

    session.step = 'confirm';
    this.sessions.set(userId, session);
    await this.client.replyMessage(
      replyToken,
      this.flexMessageService.createConfirmTicketMessage(session),
    );
  }

  private async createTicketFromSession(userId: string, replyToken: string): Promise<void> {
    const session = this.sessions.get(userId);
    if (!session || !session.categoryId || !session.subject || !session.description) {
      await this.replyText(replyToken, 'ข้อมูลไม่ครบ กรุณาเริ่มใหม่โดยพิมพ์ "แจ้งปัญหา"');
      this.sessions.delete(userId);
      return;
    }

    try {
      // Get or create user
      let user = await this.usersService.findByLineUserId(userId);
      if (!user) {
        const profile = await this.client.getProfile(userId);
        user = await this.usersService.createOrUpdateLineUser(
          userId,
          profile.displayName,
        );
      }

      // Create ticket
      const ticket = await this.ticketsService.create({
        lineUserId: userId,
        userName: user!.displayName,
        categoryId: session.categoryId!,
        subject: session.subject!,
        description: session.description!,
        images: session.images,
      });

      // Clear session
      this.sessions.delete(userId);

      // Note: TicketsService.create already emits socket event

      // Send success message
      await this.client.replyMessage(
        replyToken,
        this.flexMessageService.createTicketCreatedMessage(ticket),
      );
    } catch (error) {
      this.logger.error(`Error creating ticket: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการสร้าง Ticket กรุณาลองใหม่');
    }
  }

  private async showUserTickets(userId: string, replyToken: string): Promise<void> {
    try {
      const user = await this.usersService.findByLineUserId(userId);
      if (!user) {
        await this.replyText(
          replyToken,
          'ไม่พบข้อมูลผู้ใช้\nกรุณาแจ้งปัญหาครั้งแรกเพื่อลงทะเบียน',
        );
        return;
      }

      const { tickets } = await this.ticketsService.findByCreator(
        userId,
        5,
      );

      if (tickets.length === 0) {
        await this.replyText(replyToken, 'คุณยังไม่มี Ticket\nพิมพ์ "แจ้งปัญหา" เพื่อสร้างใหม่');
        return;
      }

      await this.client.replyMessage(
        replyToken,
        this.flexMessageService.createTicketListMessage(tickets),
      );
    } catch (error) {
      this.logger.error(`Error showing tickets: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    }
  }

  private async showTicketDetail(
    userId: string,
    ticketId: number,
    replyToken: string,
  ): Promise<void> {
    try {
      const ticket = await this.ticketsService.findOne(ticketId);
      await this.client.replyMessage(
        replyToken,
        this.flexMessageService.createTicketDetailMessage(ticket),
      );
    } catch (error) {
      this.logger.error(`Error showing ticket detail: ${error}`);
      await this.replyText(replyToken, 'ไม่พบ Ticket ที่ต้องการ');
    }
  }

  private async cancelTicket(
    userId: string,
    ticketId: number,
    replyToken: string,
  ): Promise<void> {
    try {
      const user = await this.usersService.findByLineUserId(userId);
      if (!user) {
        await this.replyText(replyToken, 'ไม่พบข้อมูลผู้ใช้');
        return;
      }

      await this.ticketsService.cancel(ticketId, user.id);
      await this.replyText(replyToken, `✅ ยกเลิก Ticket #${ticketId} เรียบร้อยแล้ว`);
    } catch (error) {
      this.logger.error(`Error canceling ticket: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการยกเลิก กรุณาลองใหม่');
    }
  }

  // Push notification methods
  async pushTicketStatusUpdate(lineUserId: string, ticket: any): Promise<void> {
    try {
      await this.client.pushMessage(
        lineUserId,
        this.flexMessageService.createStatusUpdateMessage(ticket),
      );
    } catch (error) {
      this.logger.error(`Error pushing status update: ${error}`);
    }
  }

  async pushTicketAssigned(lineUserId: string, ticket: any, technicianName: string): Promise<void> {
    try {
      await this.client.pushMessage(
        lineUserId,
        this.flexMessageService.createAssignedMessage(ticket, technicianName),
      );
    } catch (error) {
      this.logger.error(`Error pushing assigned notification: ${error}`);
    }
  }

  async pushTicketCompleted(lineUserId: string, ticket: any): Promise<void> {
    try {
      await this.client.pushMessage(
        lineUserId,
        this.flexMessageService.createCompletedMessage(ticket),
      );
    } catch (error) {
      this.logger.error(`Error pushing completed notification: ${error}`);
    }
  }

  // Notify all admins when new ticket is created
  async notifyAdminsNewTicket(ticket: any): Promise<void> {
    try {
      this.logger.log(`notifyAdminsNewTicket called for ticket #${ticket.id}`);
      const admins = await this.usersService.findAdminsWithLineUserId();
      this.logger.log(`Found ${admins.length} admins with LINE userId`);
      const webUrl = this.configService.get<string>('WEB_URL') || 'http://localhost:4200';

      for (const admin of admins) {
        this.logger.log(`Processing admin: ${admin.displayName} (${admin.lineUserId})`);
        if (admin.lineUserId) {
          try {
            await this.client.pushMessage(
              admin.lineUserId,
              this.flexMessageService.createAdminNewTicketNotification(ticket, webUrl, admin.lineUserId),
            );
            this.logger.log(`Notified admin ${admin.displayName} about new ticket #${ticket.id}`);
          } catch (err) {
            this.logger.error(`Error notifying admin ${admin.id}: ${err}`);
          }
        }
      }
    } catch (error) {
      this.logger.error(`Error notifying admins: ${error}`);
    }
  }

  // Admin action handlers
  private async handleAdminAssign(userId: string, ticketIdStr: string | null, replyToken: string): Promise<void> {
    const ticketId = parseInt(ticketIdStr || '0');
    if (!ticketId) {
      await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
      return;
    }

    // Check if user is admin
    const user = await this.usersService.findByLineUserId(userId);
    if (!user || user.role !== 'admin') {
      await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
      return;
    }

    try {
      const ticket = await this.ticketsService.findOne(ticketId);
      const technicians = await this.usersService.findTechnicians();

      await this.client.replyMessage(
        replyToken,
        this.flexMessageService.createTechnicianSelectMessage(ticket, technicians),
      );
    } catch (error) {
      this.logger.error(`Error showing technician list: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    }
  }

  private async handleAdminDoAssign(
    userId: string,
    ticketIdStr: string | null,
    techIdStr: string | null,
    techName: string | null,
    replyToken: string
  ): Promise<void> {
    const ticketId = parseInt(ticketIdStr || '0');
    const techId = parseInt(techIdStr || '0');

    if (!ticketId || !techId) {
      await this.replyText(replyToken, 'ข้อมูลไม่ครบ');
      return;
    }

    // Check if user is admin
    const user = await this.usersService.findByLineUserId(userId);
    if (!user || user.role !== 'admin') {
      await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
      return;
    }

    try {
      await this.ticketsService.assign(ticketId, { assignedTo: techId }, user.id);
      await this.replyText(
        replyToken,
        `✅ มอบหมาย Ticket #${ticketId} ให้ ${decodeURIComponent(techName || 'ช่าง')} เรียบร้อยแล้ว`
      );
    } catch (error) {
      this.logger.error(`Error assigning ticket: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการมอบหมาย กรุณาลองใหม่');
    }
  }

  private async handleAdminChangeStatus(
    userId: string,
    ticketIdStr: string | null,
    status: string | null,
    replyToken: string
  ): Promise<void> {
    const ticketId = parseInt(ticketIdStr || '0');

    if (!ticketId || !status) {
      await this.replyText(replyToken, 'ข้อมูลไม่ครบ');
      return;
    }

    // Check if user is admin
    const user = await this.usersService.findByLineUserId(userId);
    if (!user || user.role !== 'admin') {
      await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
      return;
    }

    try {
      await this.ticketsService.updateStatus(ticketId, { status }, user.id);
      const statusLabel = status === 'in_progress' ? 'กำลังดำเนินการ' : 
                          status === 'resolved' ? 'เสร็จสิ้น' : status;
      await this.replyText(
        replyToken,
        `✅ เปลี่ยนสถานะ Ticket #${ticketId} เป็น "${statusLabel}" เรียบร้อยแล้ว`
      );
    } catch (error) {
      this.logger.error(`Error changing status: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาดในการเปลี่ยนสถานะ กรุณาลองใหม่');
    }
  }

  private async handleAdminStatusMenu(userId: string, ticketIdStr: string | null, replyToken: string): Promise<void> {
    const ticketId = parseInt(ticketIdStr || '0');
    if (!ticketId) {
      await this.replyText(replyToken, 'ไม่พบหมายเลข Ticket');
      return;
    }

    // Check if user is admin
    const user = await this.usersService.findByLineUserId(userId);
    if (!user || user.role !== 'admin') {
      await this.replyText(replyToken, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
      return;
    }

    try {
      const ticket = await this.ticketsService.findOne(ticketId);
      await this.client.replyMessage(
        replyToken,
        this.flexMessageService.createAdminStatusChangeMessage(ticket),
      );
    } catch (error) {
      this.logger.error(`Error showing status menu: ${error}`);
      await this.replyText(replyToken, 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    }
  }

  // ======================== Manager Approval Handlers ========================

  private async handleManagerApprove(userId: string, ticketIdStr: string | null, replyToken: string): Promise<void> {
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
      await this.replyText(
        replyToken,
        `✅ อนุมัติ Ticket #${ticketId} เรียบร้อยแล้ว\nTicket จะถูกส่งต่อไปยัง Admin`,
      );
    } catch (error: any) {
      this.logger.error(`Error approving ticket: ${error}`);
      await this.replyText(replyToken, error.message || 'เกิดข้อผิดพลาดในการอนุมัติ');
    }
  }

  private async handleManagerReject(userId: string, ticketIdStr: string | null, replyToken: string): Promise<void> {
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

    // Show rejection reason selection
    await this.client.replyMessage(
      replyToken,
      this.flexMessageService.createRejectReasonMessage(ticketId),
    );
  }

  private async handleManagerRejectWithReason(
    userId: string,
    ticketIdStr: string | null,
    reason: string | null,
    replyToken: string,
  ): Promise<void> {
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
      await this.replyText(
        replyToken,
        `❌ ปฏิเสธ Ticket #${ticketId} เรียบร้อยแล้ว\nเหตุผล: ${decodeURIComponent(reason)}`,
      );
    } catch (error: any) {
      this.logger.error(`Error rejecting ticket: ${error}`);
      await this.replyText(replyToken, error.message || 'เกิดข้อผิดพลาดในการปฏิเสธ');
    }
  }

  async testPushMessage(lineUserId: string): Promise<any> {
    this.logger.log(`Testing push message to: ${lineUserId}`);
    const message: TextMessage = {
      type: 'text',
      text: '🧪 Test push notification จากระบบ Ticket',
    };
    return this.client.pushMessage(lineUserId, message);
  }

  // ======================== WO/WR Manager Approval Notifications ========================

  async pushManagerApprovalRequest(lineUserId: string, ticket: any): Promise<void> {
    try {
      const webUrl = this.configService.get<string>('WEB_URL') || 'http://localhost:4200';
      await this.client.pushMessage(
        lineUserId,
        this.flexMessageService.createManagerApprovalRequestMessage(ticket, webUrl, lineUserId),
      );
      this.logger.log(`Sent approval request to manager (${lineUserId}) for ticket ${ticket.ticketNo}`);
    } catch (error) {
      this.logger.error(`Error pushing approval request: ${error}`);
    }
  }

  async pushTicketApprovalResult(lineUserId: string, ticket: any, result: 'approved' | 'rejected', reason?: string): Promise<void> {
    try {
      await this.client.pushMessage(
        lineUserId,
        this.flexMessageService.createApprovalResultMessage(ticket, result, reason),
      );
    } catch (error) {
      this.logger.error(`Error pushing approval result: ${error}`);
    }
  }

  private async replyText(replyToken: string, text: string): Promise<MessageAPIResponseBase> {
    const message: TextMessage = {
      type: 'text',
      text,
    };
    return this.client.replyMessage(replyToken, message);
  }
}
