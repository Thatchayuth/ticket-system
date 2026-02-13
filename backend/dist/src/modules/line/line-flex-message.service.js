"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineFlexMessageService = void 0;
const common_1 = require("@nestjs/common");
let LineFlexMessageService = class LineFlexMessageService {
    constructor() {
        this.statusColors = {
            new: '#ffc107',
            open: '#ffc107',
            pending_approval: '#ff9800',
            approved: '#4caf50',
            in_progress: '#17a2b8',
            done: '#28a745',
            resolved: '#28a745',
            closed: '#6c757d',
            cancel: '#dc3545',
            cancelled: '#dc3545',
        };
        this.statusLabels = {
            new: 'รอดำเนินการ',
            open: 'รอดำเนินการ',
            pending_approval: 'รออนุมัติ',
            approved: 'อนุมัติแล้ว',
            in_progress: 'กำลังดำเนินการ',
            done: 'เสร็จสิ้น',
            resolved: 'เสร็จสิ้น',
            closed: 'ปิดแล้ว',
            cancel: 'ยกเลิก',
            cancelled: 'ยกเลิก',
        };
    }
    createWelcomeMessage() {
        const bubble = {
            type: 'bubble',
            hero: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '🎫',
                        size: '3xl',
                        align: 'center',
                    },
                ],
                backgroundColor: '#667eea',
                paddingAll: '20px',
            },
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: 'ยินดีต้อนรับ!',
                        weight: 'bold',
                        size: 'xl',
                        align: 'center',
                    },
                    {
                        type: 'text',
                        text: 'ระบบแจ้งปัญหา (Ticket System)',
                        size: 'sm',
                        color: '#888888',
                        align: 'center',
                        margin: 'sm',
                    },
                    {
                        type: 'separator',
                        margin: 'lg',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: '📝 แจ้งปัญหา - สร้าง Ticket ใหม่',
                                size: 'sm',
                                margin: 'sm',
                            },
                            {
                                type: 'text',
                                text: '📋 สถานะ - ตรวจสอบ Ticket ของคุณ',
                                size: 'sm',
                                margin: 'sm',
                            },
                            {
                                type: 'text',
                                text: '❓ เมนู - แสดงเมนูทั้งหมด',
                                size: 'sm',
                                margin: 'sm',
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '🆕 แจ้งปัญหาใหม่',
                            data: 'action=new_ticket',
                        },
                        color: '#667eea',
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '📋 ตรวจสอบสถานะ',
                            data: 'action=check_status',
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: 'ยินดีต้อนรับสู่ระบบแจ้งปัญหา',
            contents: bubble,
        };
    }
    createMenuMessage() {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📋 เมนู',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'text',
                        text: 'เลือกรายการที่ต้องการ',
                        size: 'sm',
                        color: '#888888',
                        margin: 'md',
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '🆕 แจ้งปัญหาใหม่',
                            data: 'action=new_ticket',
                        },
                        color: '#667eea',
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '📋 ตรวจสอบสถานะ Ticket',
                            data: 'action=check_status',
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: 'เมนู',
            contents: bubble,
        };
    }
    createCategorySelectMessage(categories) {
        const categoryButtons = categories.map((cat) => ({
            type: 'button',
            style: 'secondary',
            action: {
                type: 'postback',
                label: `${cat.icon || '📁'} ${cat.name}`,
                data: `action=select_category&categoryId=${cat.id}&categoryName=${encodeURIComponent(cat.name)}`,
            },
            margin: 'sm',
        }));
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📂 เลือกหมวดหมู่',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'text',
                        text: 'กรุณาเลือกหมวดหมู่ของปัญหา',
                        size: 'sm',
                        color: '#888888',
                        margin: 'sm',
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    ...categoryButtons,
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                        margin: 'lg',
                        color: '#dc3545',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: 'เลือกหมวดหมู่',
            contents: bubble,
        };
    }
    createImagePromptMessage() {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📷 แนบรูปภาพ',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'text',
                        text: 'ส่งรูปภาพประกอบปัญหา (สูงสุด 3 รูป)\nหรือกด "ข้าม" เพื่อข้ามขั้นตอนนี้',
                        size: 'sm',
                        color: '#888888',
                        margin: 'md',
                        wrap: true,
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: 'ข้าม',
                            data: 'action=skip_image',
                        },
                        flex: 1,
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                        flex: 1,
                        color: '#dc3545',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: 'แนบรูปภาพ',
            contents: bubble,
        };
    }
    createImageReceivedMessage(count) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: `✅ รับรูปภาพแล้ว (${count}/3)`,
                        weight: 'bold',
                        size: 'md',
                    },
                    {
                        type: 'text',
                        text: 'ส่งรูปเพิ่มเติม หรือกด "เสร็จสิ้น" เพื่อดำเนินการต่อ',
                        size: 'sm',
                        color: '#888888',
                        margin: 'sm',
                        wrap: true,
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '✅ เสร็จสิ้น',
                            data: 'action=skip_image',
                        },
                        color: '#28a745',
                        flex: 1,
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                        flex: 1,
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `รับรูปภาพแล้ว ${count}/3`,
            contents: bubble,
        };
    }
    createConfirmTicketMessage(session) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📝 ยืนยันข้อมูล',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        spacing: 'sm',
                        contents: [
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'หมวดหมู่:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: session.categoryName || '-',
                                        size: 'sm',
                                        flex: 3,
                                        wrap: true,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'หัวข้อ:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: session.subject || '-',
                                        size: 'sm',
                                        flex: 3,
                                        wrap: true,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'รายละเอียด:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: session.description || '-',
                                        size: 'sm',
                                        flex: 3,
                                        wrap: true,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'รูปภาพ:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: `${session.images?.length || 0} รูป`,
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '✅ ยืนยัน',
                            data: 'action=confirm_create',
                        },
                        color: '#28a745',
                        flex: 1,
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                        flex: 1,
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: 'ยืนยันการสร้าง Ticket',
            contents: bubble,
        };
    }
    createTicketCreatedMessage(ticket) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            {
                                type: 'text',
                                text: '✅',
                                size: 'xxl',
                            },
                            {
                                type: 'box',
                                layout: 'vertical',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'สร้าง Ticket สำเร็จ!',
                                        weight: 'bold',
                                        size: 'lg',
                                    },
                                    {
                                        type: 'text',
                                        text: `หมายเลข #${ticket.id}`,
                                        size: 'sm',
                                        color: '#888888',
                                    },
                                ],
                                margin: 'md',
                            },
                        ],
                    },
                    {
                        type: 'separator',
                        margin: 'lg',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        spacing: 'sm',
                        contents: [
                            {
                                type: 'text',
                                text: ticket.subject,
                                weight: 'bold',
                                wrap: true,
                            },
                            {
                                type: 'text',
                                text: ticket.description,
                                size: 'sm',
                                color: '#888888',
                                wrap: true,
                                maxLines: 3,
                            },
                        ],
                    },
                    {
                        type: 'box',
                        layout: 'baseline',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: 'สถานะ:',
                                size: 'sm',
                                color: '#888888',
                                flex: 2,
                            },
                            {
                                type: 'text',
                                text: this.statusLabels[ticket.status] || ticket.status,
                                size: 'sm',
                                color: this.statusColors[ticket.status] || '#888888',
                                flex: 3,
                                weight: 'bold',
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '📋 ดู Ticket ของฉัน',
                            data: 'action=check_status',
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `สร้าง Ticket #${ticket.id} สำเร็จ`,
            contents: bubble,
        };
    }
    createTicketListMessage(tickets) {
        const bubbles = tickets.map((ticket) => ({
            type: 'bubble',
            size: 'kilo',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            {
                                type: 'text',
                                text: `#${ticket.id}`,
                                weight: 'bold',
                                size: 'sm',
                                color: '#667eea',
                                flex: 1,
                            },
                            {
                                type: 'box',
                                layout: 'vertical',
                                contents: [
                                    {
                                        type: 'text',
                                        text: this.statusLabels[ticket.status] || ticket.status,
                                        size: 'xs',
                                        color: '#ffffff',
                                        align: 'center',
                                        wrap: false,
                                    },
                                ],
                                backgroundColor: this.statusColors[ticket.status] || '#888888',
                                cornerRadius: 'md',
                                paddingAll: 'xs',
                            },
                        ],
                        alignItems: 'center',
                    },
                    {
                        type: 'text',
                        text: ticket.subject || 'ไม่มีหัวข้อ',
                        weight: 'bold',
                        size: 'md',
                        wrap: true,
                        maxLines: 2,
                        margin: 'sm',
                    },
                    {
                        type: 'text',
                        text: ticket.category?.name || '-',
                        size: 'xs',
                        color: '#888888',
                        margin: 'sm',
                    },
                    {
                        type: 'text',
                        text: this.formatDate(ticket.createdAt),
                        size: 'xs',
                        color: '#aaaaaa',
                        margin: 'sm',
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: 'ดูรายละเอียด',
                            data: `action=ticket_detail&ticketId=${ticket.id}`,
                        },
                        color: '#667eea',
                        height: 'sm',
                    },
                ],
            },
        }));
        const carousel = {
            type: 'carousel',
            contents: bubbles,
        };
        return {
            type: 'flex',
            altText: `Ticket ของคุณ (${tickets.length} รายการ)`,
            contents: carousel,
        };
    }
    createTicketDetailMessage(ticket) {
        const canCancel = ticket.status === 'OPEN';
        const footerContents = [];
        if (canCancel) {
            footerContents.push({
                type: 'button',
                style: 'secondary',
                action: {
                    type: 'postback',
                    label: '❌ ยกเลิก Ticket',
                    data: `action=cancel_ticket&ticketId=${ticket.id}`,
                },
                color: '#dc3545',
            });
        }
        footerContents.push({
            type: 'button',
            style: 'secondary',
            action: {
                type: 'postback',
                label: '📋 กลับไปรายการ',
                data: 'action=check_status',
            },
        });
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            {
                                type: 'text',
                                text: `Ticket #${ticket.id}`,
                                weight: 'bold',
                                size: 'lg',
                                flex: 3,
                            },
                            {
                                type: 'text',
                                text: this.statusLabels[ticket.status] || ticket.status,
                                size: 'sm',
                                color: this.statusColors[ticket.status] || '#888888',
                                align: 'end',
                                flex: 2,
                                weight: 'bold',
                            },
                        ],
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'text',
                        text: ticket.subject,
                        weight: 'bold',
                        wrap: true,
                        margin: 'lg',
                    },
                    {
                        type: 'text',
                        text: ticket.description,
                        size: 'sm',
                        color: '#888888',
                        wrap: true,
                        margin: 'sm',
                    },
                    {
                        type: 'separator',
                        margin: 'lg',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        spacing: 'sm',
                        contents: [
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'หมวดหมู่:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: ticket.category?.name || '-',
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'ผู้รับผิดชอบ:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: ticket.assignee?.displayName || 'ยังไม่ได้มอบหมาย',
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'วันที่แจ้ง:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: this.formatDate(ticket.createdAt),
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: footerContents,
            },
        };
        return {
            type: 'flex',
            altText: `Ticket #${ticket.id}: ${ticket.subject}`,
            contents: bubble,
        };
    }
    createStatusUpdateMessage(ticket) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '🔔 สถานะ Ticket อัปเดต',
                        weight: 'bold',
                        size: 'md',
                        color: '#667eea',
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: `Ticket #${ticket.id}`,
                                size: 'sm',
                                color: '#888888',
                            },
                            {
                                type: 'text',
                                text: ticket.subject,
                                weight: 'bold',
                                wrap: true,
                                margin: 'sm',
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                margin: 'lg',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'สถานะใหม่:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: this.statusLabels[ticket.status] || ticket.status,
                                        size: 'sm',
                                        color: this.statusColors[ticket.status] || '#888888',
                                        flex: 3,
                                        weight: 'bold',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: 'ดูรายละเอียด',
                            data: `action=ticket_detail&ticketId=${ticket.id}`,
                        },
                        color: '#667eea',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `Ticket #${ticket.id} สถานะเปลี่ยนเป็น ${this.statusLabels[ticket.status]}`,
            contents: bubble,
        };
    }
    createAssignedMessage(ticket, technicianName) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '👨‍🔧 มอบหมายช่างแล้ว',
                        weight: 'bold',
                        size: 'md',
                        color: '#17a2b8',
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: `Ticket #${ticket.id}`,
                                size: 'sm',
                                color: '#888888',
                            },
                            {
                                type: 'text',
                                text: ticket.subject,
                                weight: 'bold',
                                wrap: true,
                                margin: 'sm',
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                margin: 'lg',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'ผู้รับผิดชอบ:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: technicianName,
                                        size: 'sm',
                                        flex: 3,
                                        weight: 'bold',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: 'ดูรายละเอียด',
                            data: `action=ticket_detail&ticketId=${ticket.id}`,
                        },
                        color: '#667eea',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `Ticket #${ticket.id} มอบหมายให้ ${technicianName}`,
            contents: bubble,
        };
    }
    createCompletedMessage(ticket) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '✅ Ticket เสร็จสิ้น',
                        weight: 'bold',
                        size: 'md',
                        color: '#28a745',
                    },
                    {
                        type: 'separator',
                        margin: 'md',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: `Ticket #${ticket.id}`,
                                size: 'sm',
                                color: '#888888',
                            },
                            {
                                type: 'text',
                                text: ticket.subject,
                                weight: 'bold',
                                wrap: true,
                                margin: 'sm',
                            },
                            {
                                type: 'text',
                                text: 'ปัญหาของคุณได้รับการแก้ไขแล้ว',
                                size: 'sm',
                                color: '#28a745',
                                margin: 'lg',
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: 'ดูรายละเอียด',
                            data: `action=ticket_detail&ticketId=${ticket.id}`,
                        },
                        color: '#28a745',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `Ticket #${ticket.id} เสร็จสิ้นแล้ว`,
            contents: bubble,
        };
    }
    formatDate(date) {
        const d = new Date(date);
        const thaiMonths = [
            'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
            'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
        ];
        const day = d.getDate();
        const month = thaiMonths[d.getMonth()];
        const year = d.getFullYear() + 543;
        const hours = d.getHours().toString().padStart(2, '0');
        const minutes = d.getMinutes().toString().padStart(2, '0');
        return `${day} ${month} ${year} ${hours}:${minutes} น.`;
    }
    createAdminNewTicketNotification(ticket, webUrl, lineUserId) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            {
                                type: 'text',
                                text: '🆕',
                                size: 'xxl',
                                flex: 0,
                            },
                            {
                                type: 'box',
                                layout: 'vertical',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'Ticket ใหม่!',
                                        weight: 'bold',
                                        size: 'lg',
                                        color: '#dc3545',
                                    },
                                    {
                                        type: 'text',
                                        text: `#${ticket.id}`,
                                        size: 'sm',
                                        color: '#888888',
                                    },
                                ],
                                margin: 'md',
                            },
                        ],
                    },
                    {
                        type: 'separator',
                        margin: 'lg',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        spacing: 'sm',
                        contents: [
                            {
                                type: 'text',
                                text: ticket.subject,
                                weight: 'bold',
                                wrap: true,
                            },
                            {
                                type: 'text',
                                text: ticket.description,
                                size: 'sm',
                                color: '#888888',
                                wrap: true,
                                maxLines: 3,
                            },
                        ],
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        spacing: 'sm',
                        contents: [
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'หมวดหมู่:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: ticket.category?.name || '-',
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'ผู้แจ้ง:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: ticket.userName || '-',
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    {
                                        type: 'text',
                                        text: 'เวลา:',
                                        size: 'sm',
                                        color: '#888888',
                                        flex: 2,
                                    },
                                    {
                                        type: 'text',
                                        text: this.formatDate(ticket.createdAt || new Date()),
                                        size: 'sm',
                                        flex: 3,
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '📋 มอบหมายงาน',
                            data: `action=admin_assign&ticketId=${ticket.id}`,
                        },
                        color: '#4f46e5',
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'uri',
                            label: '🌐 เปิดในเว็บ',
                            uri: lineUserId
                                ? `${webUrl}/auth/line-callback?lineUserId=${lineUserId}&redirect=${encodeURIComponent(`/admin/tickets/${ticket.id}`)}`
                                : `${webUrl}/admin/tickets/${ticket.id}`,
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `🆕 Ticket ใหม่ #${ticket.id}: ${ticket.subject}`,
            contents: bubble,
        };
    }
    createTechnicianSelectMessage(ticket, technicians) {
        const techButtons = technicians.slice(0, 5).map((tech) => ({
            type: 'button',
            style: 'secondary',
            action: {
                type: 'postback',
                label: `👤 ${tech.displayName}`,
                data: `action=admin_do_assign&ticketId=${ticket.id}&techId=${tech.id}&techName=${encodeURIComponent(tech.displayName)}`,
            },
            margin: 'sm',
        }));
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '👨‍🔧 เลือกช่างเทคนิค',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'text',
                        text: `Ticket #${ticket.id}: ${ticket.subject}`,
                        size: 'sm',
                        color: '#888888',
                        margin: 'sm',
                        wrap: true,
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    ...techButtons,
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                        margin: 'lg',
                        color: '#dc3545',
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `เลือกช่างเทคนิคสำหรับ Ticket #${ticket.id}`,
            contents: bubble,
        };
    }
    createAdminStatusChangeMessage(ticket) {
        const bubble = {
            type: 'bubble',
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📊 เปลี่ยนสถานะ',
                        weight: 'bold',
                        size: 'lg',
                    },
                    {
                        type: 'text',
                        text: `Ticket #${ticket.id}: ${ticket.subject}`,
                        size: 'sm',
                        color: '#888888',
                        margin: 'sm',
                        wrap: true,
                    },
                    {
                        type: 'box',
                        layout: 'horizontal',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'text',
                                text: 'สถานะปัจจุบัน:',
                                size: 'sm',
                                color: '#888888',
                                flex: 2,
                            },
                            {
                                type: 'text',
                                text: this.statusLabels[ticket.status] || ticket.status,
                                size: 'sm',
                                color: this.statusColors[ticket.status] || '#888888',
                                flex: 3,
                                weight: 'bold',
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                spacing: 'sm',
                contents: [
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '🔄 กำลังดำเนินการ',
                            data: `action=admin_change_status&ticketId=${ticket.id}&status=in_progress`,
                        },
                        color: '#17a2b8',
                    },
                    {
                        type: 'button',
                        style: 'primary',
                        action: {
                            type: 'postback',
                            label: '✅ เสร็จสิ้น',
                            data: `action=admin_change_status&ticketId=${ticket.id}&status=resolved`,
                        },
                        color: '#28a745',
                    },
                    {
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: '❌ ยกเลิก',
                            data: 'action=cancel',
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `เปลี่ยนสถานะ Ticket #${ticket.id}`,
            contents: bubble,
        };
    }
    createManagerApprovalRequestMessage(ticket, webUrl, managerLineUserId) {
        const redirectUrl = `/auth/line-callback?lineUserId=${managerLineUserId || ''}&redirect=/admin/tickets/${ticket.id}`;
        const fullWebUrl = `${webUrl}${redirectUrl}`;
        const bubble = {
            type: 'bubble',
            header: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '📋 WR - รออนุมัติ',
                        weight: 'bold',
                        size: 'lg',
                        color: '#ffffff',
                    },
                    {
                        type: 'text',
                        text: ticket.ticketNo,
                        size: 'sm',
                        color: '#ffffffcc',
                        margin: 'sm',
                    },
                ],
                backgroundColor: '#ff9800',
                paddingAll: '15px',
            },
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: ticket.subject,
                        weight: 'bold',
                        size: 'md',
                        wrap: true,
                    },
                    {
                        type: 'text',
                        text: ticket.description?.substring(0, 100) + (ticket.description?.length > 100 ? '...' : ''),
                        size: 'sm',
                        color: '#666666',
                        wrap: true,
                        margin: 'sm',
                    },
                    {
                        type: 'separator',
                        margin: 'lg',
                    },
                    {
                        type: 'box',
                        layout: 'vertical',
                        margin: 'lg',
                        contents: [
                            {
                                type: 'box',
                                layout: 'horizontal',
                                contents: [
                                    { type: 'text', text: 'ผู้แจ้ง:', size: 'sm', color: '#888888', flex: 3 },
                                    { type: 'text', text: ticket.userName, size: 'sm', flex: 5 },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                margin: 'sm',
                                contents: [
                                    { type: 'text', text: 'หมวดหมู่:', size: 'sm', color: '#888888', flex: 3 },
                                    { type: 'text', text: ticket.category?.name || '-', size: 'sm', flex: 5 },
                                ],
                            },
                            {
                                type: 'box',
                                layout: 'horizontal',
                                margin: 'sm',
                                contents: [
                                    { type: 'text', text: 'แผนก:', size: 'sm', color: '#888888', flex: 3 },
                                    { type: 'text', text: ticket.department?.name || '-', size: 'sm', flex: 5 },
                                ],
                            },
                        ],
                    },
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            {
                                type: 'button',
                                style: 'primary',
                                color: '#4caf50',
                                action: {
                                    type: 'postback',
                                    label: '✅ อนุมัติ',
                                    data: `action=manager_approve&ticketId=${ticket.id}`,
                                },
                                flex: 1,
                            },
                            {
                                type: 'button',
                                style: 'primary',
                                color: '#f44336',
                                action: {
                                    type: 'postback',
                                    label: '❌ ปฏิเสธ',
                                    data: `action=manager_reject&ticketId=${ticket.id}`,
                                },
                                flex: 1,
                                margin: 'sm',
                            },
                        ],
                    },
                    {
                        type: 'button',
                        style: 'link',
                        action: {
                            type: 'uri',
                            label: '🔗 เปิดในเว็บ',
                            uri: fullWebUrl,
                        },
                        margin: 'sm',
                    },
                ],
                spacing: 'sm',
            },
        };
        return {
            type: 'flex',
            altText: `[WR] Ticket ${ticket.ticketNo} รออนุมัติ - ${ticket.subject}`,
            contents: bubble,
        };
    }
    createRejectReasonMessage(ticketId) {
        const reasons = [
            'ข้อมูลไม่เพียงพอ',
            'ไม่อยู่ในขอบเขตงาน',
            'ซ้ำซ้อนกับ Ticket อื่น',
            'ไม่เร่งด่วน ชะลอก่อน',
        ];
        const bubble = {
            type: 'bubble',
            header: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: '❌ เหตุผลในการปฏิเสธ',
                        weight: 'bold',
                        size: 'md',
                        color: '#ffffff',
                    },
                    {
                        type: 'text',
                        text: `Ticket #${ticketId}`,
                        size: 'sm',
                        color: '#ffffffcc',
                    },
                ],
                backgroundColor: '#f44336',
                paddingAll: '15px',
            },
            body: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: 'กรุณาเลือกเหตุผล:',
                        size: 'sm',
                        color: '#666666',
                        margin: 'md',
                    },
                    ...reasons.map((reason) => ({
                        type: 'button',
                        style: 'secondary',
                        action: {
                            type: 'postback',
                            label: reason,
                            data: `action=manager_reject_reason&ticketId=${ticketId}&reason=${encodeURIComponent(reason)}`,
                        },
                        margin: 'sm',
                    })),
                ],
            },
            footer: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'button',
                        style: 'link',
                        action: {
                            type: 'postback',
                            label: '↩️ ยกเลิก',
                            data: 'action=cancel',
                        },
                    },
                ],
            },
        };
        return {
            type: 'flex',
            altText: `เลือกเหตุผลปฏิเสธ Ticket #${ticketId}`,
            contents: bubble,
        };
    }
    createApprovalResultMessage(ticket, result, reason) {
        const isApproved = result === 'approved';
        const headerColor = isApproved ? '#4caf50' : '#f44336';
        const emoji = isApproved ? '✅' : '❌';
        const resultText = isApproved ? 'อนุมัติแล้ว' : 'ถูกปฏิเสธ';
        const bodyContents = [
            {
                type: 'text',
                text: `${emoji} Ticket ของคุณ${resultText}`,
                weight: 'bold',
                size: 'md',
                wrap: true,
            },
            {
                type: 'separator',
                margin: 'lg',
            },
            {
                type: 'box',
                layout: 'vertical',
                margin: 'lg',
                contents: [
                    {
                        type: 'box',
                        layout: 'horizontal',
                        contents: [
                            { type: 'text', text: 'เลขที่:', size: 'sm', color: '#888888', flex: 3 },
                            { type: 'text', text: ticket.ticketNo, size: 'sm', flex: 5 },
                        ],
                    },
                    {
                        type: 'box',
                        layout: 'horizontal',
                        margin: 'sm',
                        contents: [
                            { type: 'text', text: 'หัวข้อ:', size: 'sm', color: '#888888', flex: 3 },
                            { type: 'text', text: ticket.subject, size: 'sm', flex: 5, wrap: true },
                        ],
                    },
                ],
            },
        ];
        if (!isApproved && reason) {
            bodyContents.push({
                type: 'separator',
                margin: 'lg',
            }, {
                type: 'box',
                layout: 'vertical',
                margin: 'lg',
                contents: [
                    {
                        type: 'text',
                        text: '📝 เหตุผล:',
                        size: 'sm',
                        color: '#888888',
                    },
                    {
                        type: 'text',
                        text: reason,
                        size: 'sm',
                        wrap: true,
                        margin: 'sm',
                    },
                ],
            });
        }
        if (isApproved) {
            bodyContents.push({
                type: 'text',
                text: '📌 Ticket ของคุณถูกส่งต่อไปยัง Admin เพื่อดำเนินการแล้ว',
                size: 'xs',
                color: '#888888',
                wrap: true,
                margin: 'lg',
            });
        }
        const bubble = {
            type: 'bubble',
            header: {
                type: 'box',
                layout: 'vertical',
                contents: [
                    {
                        type: 'text',
                        text: `${emoji} ผลการอนุมัติ`,
                        weight: 'bold',
                        size: 'lg',
                        color: '#ffffff',
                    },
                ],
                backgroundColor: headerColor,
                paddingAll: '15px',
            },
            body: {
                type: 'box',
                layout: 'vertical',
                contents: bodyContents,
            },
        };
        return {
            type: 'flex',
            altText: `${emoji} Ticket ${ticket.ticketNo} - ${resultText}`,
            contents: bubble,
        };
    }
};
exports.LineFlexMessageService = LineFlexMessageService;
exports.LineFlexMessageService = LineFlexMessageService = __decorate([
    (0, common_1.Injectable)()
], LineFlexMessageService);
//# sourceMappingURL=line-flex-message.service.js.map