import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TicketService, Ticket, Category } from '../services/ticket.service';
import { CategoryService } from '../services/category.service';
import { UserService } from '../services/user.service';
import { NotificationService } from '@core/services/notification.service';
import { StatusBadgeComponent } from '@shared/components/status-badge/status-badge.component';
import { CategoryBadgeComponent } from '@shared/components/category-badge/category-badge.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';
import { ThaiDatePipe } from '@shared/pipes/thai-date.pipe';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    StatusBadgeComponent,
    CategoryBadgeComponent,
    LoadingSpinnerComponent,
    ThaiDatePipe
  ],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <a routerLink="/admin/tickets" class="back-btn">
            <i class="bi bi-arrow-left"></i>
          </a>
          <div class="header-info">
            <div class="header-title-row">
              <h1>{{ ticket()?.ticketNo || 'Ticket #' + ticketId }}</h1>
              @if (ticket()) {
                <span class="wf-badge-lg" [attr.data-wf]="ticket()!.workflowCode || 'WO'">
                  {{ ticket()!.workflowCode || 'WO' }}
                </span>
                <app-status-badge [status]="ticket()!.status"></app-status-badge>
                @if (ticket()!.approvalStatus === 'pending') {
                  <span class="approval-pending-badge">รออนุมัติ</span>
                } @else if (ticket()!.approvalStatus === 'rejected') {
                  <span class="approval-rejected-badge">ถูกปฏิเสธ</span>
                } @else if (ticket()!.approvalStatus === 'approved') {
                  <span class="approval-approved-badge">อนุมัติแล้ว</span>
                }
              }
            </div>
          </div>
        </div>
      </div>

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else if (ticket()) {
        <div class="detail-grid">
          <!-- Main Content -->
          <div class="main-section">
            <!-- Ticket Info Card -->
            <div class="content-card">
              <div class="card-header">
                <h3>{{ ticket()!.subject }}</h3>
              </div>
              <div class="card-body">
                <p class="ticket-description">{{ ticket()!.description }}</p>
                
                @if (ticket()?.images && ticket()!.images!.length > 0) {
                  <div class="images-section">
                    <h5>
                      <i class="bi bi-images me-2"></i>
                      รูปภาพแนบ
                    </h5>
                    <div class="images-grid">
                      @for (image of ticket()!.images!; track image.id) {
                        <img 
                          [src]="image.imageUrl" 
                          (click)="openImage(image.imageUrl)"
                        >
                      }
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Actions Card -->
            <div class="content-card">
              <div class="card-header">
                <h4>
                  <i class="bi bi-gear me-2"></i>
                  จัดการ Ticket
                </h4>
              </div>
              <div class="card-body">
                <div class="actions-grid">
                  <!-- Workflow Switch (Admin only) -->
                  <div class="action-item">
                    <label>Workflow</label>
                    <div class="action-input">
                      <select [(ngModel)]="newWorkflowCode">
                        <option value="WO">WO - Work Order</option>
                        <option value="WR">WR - Work Request</option>
                      </select>
                      <button 
                        class="btn-action btn-warning"
                        (click)="changeWorkflow()"
                        [disabled]="isSaving() || newWorkflowCode === ticket()!.workflowCode"
                      >
                        <i class="bi bi-arrow-repeat me-1"></i>
                        เปลี่ยน
                      </button>
                    </div>
                  </div>
                  <!-- Status Update -->
                  <div class="action-item">
                    <label>เปลี่ยนสถานะ</label>
                    <div class="action-input">
                      <select [(ngModel)]="newStatus">
                        <option value="new">ใหม่</option>
                        <option value="pending_approval">รออนุมัติ</option>
                        <option value="approved">อนุมัติแล้ว</option>
                        <option value="in_progress">กำลังดำเนินการ</option>
                        <option value="done">เสร็จสิ้น</option>
                        <option value="cancel">ยกเลิก</option>
                      </select>
                      <button 
                        class="btn-action btn-primary"
                        (click)="updateStatus()"
                        [disabled]="isSaving()"
                      >
                        @if (isSaving()) {
                          <span class="spinner-border spinner-border-sm"></span>
                        } @else {
                          <i class="bi bi-check-lg me-1"></i>
                          บันทึก
                        }
                      </button>
                    </div>
                  </div>

                  <!-- Assign -->
                  <div class="action-item">
                    <label>มอบหมายให้</label>
                    <div class="action-input">
                      <select [(ngModel)]="newAssignee">
                        <option [ngValue]="null">-- เลือกผู้รับผิดชอบ --</option>
                        @for (tech of technicians(); track tech.id) {
                          <option [ngValue]="tech.id">{{ tech.displayName }}</option>
                        }
                      </select>
                      <button 
                        class="btn-action btn-success"
                        (click)="assignTicket()"
                        [disabled]="isSaving() || !newAssignee"
                      >
                        <i class="bi bi-person-check me-1"></i>
                        มอบหมาย
                      </button>
                    </div>
                  </div>

                  <!-- Category Update -->
                  <div class="action-item">
                    <label>เปลี่ยนประเภท</label>
                    <div class="action-input">
                      <select [(ngModel)]="newCategory">
                        <option [ngValue]="null">-- เลือกประเภท --</option>
                        @for (cat of categories(); track cat.id) {
                          <option [ngValue]="cat.id">{{ cat.name }}</option>
                        }
                      </select>
                      <button 
                        class="btn-action btn-info"
                        (click)="updateCategory()"
                        [disabled]="isSaving() || !newCategory"
                      >
                        <i class="bi bi-tag me-1"></i>
                        เปลี่ยน
                      </button>
                    </div>
                  </div>

                  <!-- Cancel -->
                  <div class="action-item">
                    <label>&nbsp;</label>
                    <button 
                      class="btn-cancel-ticket"
                      (click)="cancelTicket()"
                      [disabled]="isSaving() || ticket()!.status === 'cancel'"
                    >
                      <i class="bi bi-x-circle me-1"></i>
                      ยกเลิก Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Manager Approval Card (for WR pending approval) -->
            @if (ticket()!.workflowCode === 'WR' && ticket()!.approvalStatus === 'pending') {
              <div class="content-card approval-card">
                <div class="card-header approval-header">
                  <h4>
                    <i class="bi bi-shield-check me-2"></i>
                    อนุมัติ / ปฏิเสธ
                  </h4>
                </div>
                <div class="card-body">
                  <p class="approval-desc">คำขอนี้เป็น WR (ต้องผ่านการอนุมัติ) กรุณาดำเนินการ</p>
                  <div class="approval-actions">
                    <button 
                      class="btn-approve"
                      (click)="approveTicket()"
                      [disabled]="isSaving()"
                    >
                      <i class="bi bi-check-circle me-1"></i>
                      อนุมัติ
                    </button>
                    <div class="reject-section">
                      <input 
                        type="text" 
                        [(ngModel)]="rejectionReason" 
                        placeholder="เหตุผลที่ปฏิเสธ..."
                        class="reject-input"
                      >
                      <button 
                        class="btn-reject"
                        (click)="rejectTicket()"
                        [disabled]="isSaving() || !rejectionReason.trim()"
                      >
                        <i class="bi bi-x-circle me-1"></i>
                        ปฏิเสธ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            }

            <!-- Rejection Info -->
            @if (ticket()!.approvalStatus === 'rejected' && ticket()!.rejectionReason) {
              <div class="content-card rejection-card">
                <div class="card-header rejection-header">
                  <h4>
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    เหตุผลที่ปฏิเสธ
                  </h4>
                </div>
                <div class="card-body">
                  <p class="rejection-reason">{{ ticket()!.rejectionReason }}</p>
                  @if (ticket()!.approvedBy) {
                    <span class="rejected-by">โดย: {{ ticket()!.approvedBy!.displayName }}</span>
                  }
                </div>
              </div>
            }

            <!-- Approval Logs -->
            @if (ticket()!.approvalLogs && ticket()!.approvalLogs!.length > 0) {
              <div class="content-card">
                <div class="card-header">
                  <h4>
                    <i class="bi bi-clock-history me-2"></i>
                    ประวัติการอนุมัติ
                  </h4>
                </div>
                <div class="card-body">
                  <div class="approval-log-list">
                    @for (log of ticket()!.approvalLogs!; track log.id) {
                      <div class="approval-log-item">
                        <div class="log-action" [attr.data-action]="log.action">
                          {{ log.action === 'approved' ? 'อนุมัติ' : 'ปฏิเสธ' }}
                        </div>
                        <div class="log-details">
                          <span class="log-manager">{{ log.manager.displayName || 'Manager' }}</span>
                          @if (log.reason) {
                            <span class="log-reason">{{ log.reason }}</span>
                          }
                          <span class="log-date">{{ log.createdAt | thaiDate:'long' }}</span>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
          <div class="sidebar-section">
            <div class="info-card">
              <div class="card-header">
                <h4>
                  <i class="bi bi-info-circle me-2"></i>
                  ข้อมูล Ticket
                </h4>
              </div>
              <div class="card-body">
                <div class="info-list">
                  <div class="info-item">
                    <span class="info-label">Workflow</span>
                    <span class="info-value">
                      <span class="wf-badge-sm" [attr.data-wf]="ticket()!.workflowCode || 'WO'">
                        {{ ticket()!.workflowCode || 'WO' }}
                      </span>
                    </span>
                  </div>
                  @if (ticket()!.department) {
                    <div class="info-item">
                      <span class="info-label">แผนก</span>
                      <span class="info-value">{{ ticket()!.department!.name }}</span>
                    </div>
                  }
                  <div class="info-item">
                    <span class="info-label">ผู้แจ้ง</span>
                    <span class="info-value">{{ ticket()!.userName }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">LINE ID</span>
                    <span class="info-value code">{{ ticket()!.lineUserId || '-' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">ประเภท</span>
                    <span class="info-value">
                      @if (ticket()!.category) {
                        <app-category-badge [category]="ticket()!.category!"></app-category-badge>
                      } @else {
                        <span class="text-muted">-</span>
                      }
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">ผู้รับผิดชอบ</span>
                    <span class="info-value">
                      @if (ticket()!.assignee) {
                        {{ ticket()!.assignee!.displayName }}
                      } @else {
                        <span class="text-muted">ยังไม่มอบหมาย</span>
                      }
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Priority</span>
                    <span class="info-value">
                      <span class="priority-badge" [attr.data-priority]="ticket()!.priority">
                        {{ ticket()!.priority }}
                      </span>
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">วันที่แจ้ง</span>
                    <span class="info-value">{{ ticket()!.createdAt | thaiDate:'long' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">อัพเดตล่าสุด</span>
                    <span class="info-value">{{ ticket()!.updatedAt | thaiDate:'long' }}</span>
                  </div>
                  @if (ticket()!.closedAt) {
                    <div class="info-item">
                      <span class="info-label">ปิดงาน</span>
                      <span class="info-value">{{ ticket()!.closedAt | thaiDate:'long' }}</span>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="not-found">
          <i class="bi bi-exclamation-circle"></i>
          <p>ไม่พบข้อมูล Ticket</p>
          <a routerLink="/admin/tickets" class="btn-back-list">
            กลับไปรายการ
          </a>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-container {
      padding: 1.5rem;
    }

    /* Header */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .back-btn {
      width: 42px;
      height: 42px;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      text-decoration: none;
      transition: all 0.2s;
    }

    .back-btn:hover {
      background: #f1f5f9;
      color: #4f46e5;
    }

    .header-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .header-title-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .header-info h1 {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
    }

    .wf-badge-lg {
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.25rem 0.75rem;
      border-radius: 6px;
      letter-spacing: 0.5px;
    }

    .wf-badge-lg[data-wf="WO"] {
      background: rgba(79, 70, 229, 0.15);
      color: #4f46e5;
    }

    .wf-badge-lg[data-wf="WR"] {
      background: rgba(245, 158, 11, 0.15);
      color: #d97706;
    }

    .wf-badge-sm {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.15rem 0.5rem;
      border-radius: 4px;
    }

    .wf-badge-sm[data-wf="WO"] {
      background: rgba(79, 70, 229, 0.15);
      color: #4f46e5;
    }

    .wf-badge-sm[data-wf="WR"] {
      background: rgba(245, 158, 11, 0.15);
      color: #d97706;
    }

    .approval-pending-badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      background: rgba(245, 158, 11, 0.15);
      color: #d97706;
      font-weight: 500;
    }

    .approval-rejected-badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      background: rgba(239, 68, 68, 0.15);
      color: #dc2626;
      font-weight: 500;
    }

    .approval-approved-badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      background: rgba(16, 185, 129, 0.15);
      color: #059669;
      font-weight: 500;
    }

    /* Detail Grid */
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 1.5rem;
    }

    /* Cards */
    .content-card,
    .info-card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .content-card {
      margin-bottom: 1.5rem;
    }

    .card-header {
      padding: 1rem 1.25rem;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }

    .card-header h3 {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 500;
    }

    .card-header h4 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      display: flex;
      align-items: center;
    }

    .card-body {
      padding: 1.25rem;
    }

    .ticket-description {
      white-space: pre-wrap;
      line-height: 1.7;
      color: #475569;
    }

    /* Images */
    .images-section {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    .images-section h5 {
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 1rem;
      color: #64748b;
    }

    .images-grid {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .images-grid img {
      width: 120px;
      height: 120px;
      object-fit: cover;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .images-grid img:hover {
      transform: scale(1.05);
    }

    /* Actions */
    .actions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .action-item label {
      display: block;
      font-size: 0.8rem;
      color: #64748b;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    .action-input {
      display: flex;
      gap: 0.5rem;
    }

    .action-input select {
      flex: 1;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .btn-action {
      display: flex;
      align-items: center;
      padding: 0.625rem 1rem;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
      white-space: nowrap;
    }

    .btn-primary {
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff;
    }

    .btn-success {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
    }

    .btn-info {
      background: linear-gradient(135deg, #06b6d4, #0891b2);
      color: #fff;
    }

    .btn-warning {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #fff;
    }

    .btn-action:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-cancel-ticket {
      width: 100%;
      padding: 0.625rem 1rem;
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
    }

    .btn-cancel-ticket:disabled {
      opacity: 0.6;
    }

    /* Approval Card */
    .approval-card {
      border: 2px solid #f59e0b;
    }

    .approval-header {
      background: rgba(245, 158, 11, 0.1) !important;
    }

    .approval-desc {
      color: #64748b;
      margin-bottom: 1rem;
    }

    .approval-actions {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .btn-approve {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-approve:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16,185,129,0.3); }
    .btn-approve:disabled { opacity: 0.6; cursor: not-allowed; }

    .reject-section {
      display: flex;
      gap: 0.5rem;
    }

    .reject-input {
      flex: 1;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .btn-reject {
      display: flex;
      align-items: center;
      padding: 0.625rem 1rem;
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
      white-space: nowrap;
    }

    .btn-reject:disabled { opacity: 0.6; cursor: not-allowed; }

    /* Rejection Card */
    .rejection-card {
      border: 2px solid #ef4444;
    }

    .rejection-header {
      background: rgba(239, 68, 68, 0.1) !important;
    }

    .rejection-reason {
      color: #dc2626;
      font-weight: 500;
      margin-bottom: 0.5rem;
    }

    .rejected-by {
      font-size: 0.85rem;
      color: #64748b;
    }

    /* Approval Logs */
    .approval-log-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .approval-log-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.75rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .log-action {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      white-space: nowrap;
    }

    .log-action[data-action="approved"] {
      background: rgba(16, 185, 129, 0.15);
      color: #059669;
    }

    .log-action[data-action="rejected"] {
      background: rgba(239, 68, 68, 0.15);
      color: #dc2626;
    }

    .log-details {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .log-manager { font-weight: 500; font-size: 0.9rem; }
    .log-reason { font-size: 0.85rem; color: #64748b; }
    .log-date { font-size: 0.8rem; color: #94a3b8; }

    /* Info Card */
    .info-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid #f1f5f9;
    }

    .info-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .info-label {
      font-size: 0.85rem;
      color: #64748b;
    }

    .info-value {
      font-weight: 500;
      text-align: right;
    }

    .info-value.code {
      font-family: monospace;
      font-size: 0.8rem;
      background: #f1f5f9;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }

    .text-muted {
      color: #94a3b8;
      font-weight: 400;
    }

    .priority-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      font-size: 0.8rem;
      text-transform: capitalize;
    }

    .priority-badge[data-priority="low"] {
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
    }

    .priority-badge[data-priority="medium"] {
      background: rgba(6, 182, 212, 0.1);
      color: #0891b2;
    }

    .priority-badge[data-priority="high"] {
      background: rgba(245, 158, 11, 0.1);
      color: #d97706;
    }

    .priority-badge[data-priority="urgent"] {
      background: rgba(239, 68, 68, 0.1);
      color: #dc2626;
    }

    /* Not Found */
    .not-found {
      background: #fff;
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
      color: #64748b;
    }

    .not-found i {
      font-size: 4rem;
      color: #f59e0b;
      margin-bottom: 1rem;
    }

    .btn-back-list {
      display: inline-block;
      margin-top: 1rem;
      padding: 0.5rem 1.5rem;
      background: #4f46e5;
      color: #fff;
      border-radius: 8px;
      text-decoration: none;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .detail-grid {
        grid-template-columns: 1fr;
      }

      .actions-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .page-container {
        padding: 1rem;
      }

      .header-info h1 {
        font-size: 1.25rem;
      }

      .action-input {
        flex-direction: column;
      }

      .btn-action {
        justify-content: center;
      }
    }
  `]
})
export class TicketDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ticketService = inject(TicketService);
  private readonly categoryService = inject(CategoryService);
  private readonly userService = inject(UserService);
  private readonly notificationService = inject(NotificationService);

  ticketId!: number;
  ticket = signal<(Ticket & { images?: { id: number; imageUrl: string }[] }) | null>(null);
  categories = signal<Category[]>([]);
  technicians = signal<{ id: number; displayName: string }[]>([]);
  
  isLoading = signal(true);
  isSaving = signal(false);

  newStatus = '';
  newAssignee: number | null = null;
  newCategory: number | null = null;
  newWorkflowCode: 'WO' | 'WR' = 'WO';
  rejectionReason = '';

  ngOnInit(): void {
    this.ticketId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTicket();
    this.loadCategories();
    this.loadTechnicians();
  }

  loadTicket(): void {
    this.isLoading.set(true);
    this.ticketService.getTicket(this.ticketId).subscribe({
      next: (ticket) => {
        this.ticket.set(ticket);
        this.newStatus = ticket.status;
        this.newAssignee = ticket.assignedTo;
        this.newCategory = ticket.categoryId;
        this.newWorkflowCode = (ticket.workflowCode as 'WO' | 'WR') || 'WO';
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error('ไม่พบข้อมูล Ticket');
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories)
    });
  }

  loadTechnicians(): void {
    this.userService.getTechnicians().subscribe({
      next: (users) => this.technicians.set(users)
    });
  }

  updateStatus(): void {
    this.isSaving.set(true);
    this.ticketService.updateStatus(this.ticketId, this.newStatus).subscribe({
      next: (updated) => {
        this.ticket.set({ ...this.ticket()!, ...updated });
        this.isSaving.set(false);
        this.notificationService.success('อัพเดตสถานะสำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถอัพเดตสถานะได้');
      }
    });
  }

  assignTicket(): void {
    if (!this.newAssignee) return;
    
    this.isSaving.set(true);
    this.ticketService.assignTicket(this.ticketId, this.newAssignee).subscribe({
      next: (updated) => {
        this.ticket.set({ ...this.ticket()!, ...updated });
        this.isSaving.set(false);
        this.notificationService.success('มอบหมายงานสำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถมอบหมายงานได้');
      }
    });
  }

  updateCategory(): void {
    if (!this.newCategory) return;
    
    this.isSaving.set(true);
    this.ticketService.updateTicket(this.ticketId, { categoryId: this.newCategory }).subscribe({
      next: (updated) => {
        this.ticket.set({ ...this.ticket()!, ...updated });
        this.isSaving.set(false);
        this.notificationService.success('เปลี่ยนประเภทสำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถเปลี่ยนประเภทได้');
      }
    });
  }

  cancelTicket(): void {
    if (!confirm('ยืนยันการยกเลิก Ticket นี้?')) return;
    
    this.isSaving.set(true);
    this.ticketService.cancelTicket(this.ticketId).subscribe({
      next: (updated) => {
        this.ticket.set({ ...this.ticket()!, ...updated });
        this.newStatus = 'cancel';
        this.isSaving.set(false);
        this.notificationService.success('ยกเลิก Ticket สำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถยกเลิก Ticket ได้');
      }
    });
  }

  changeWorkflow(): void {
    if (this.newWorkflowCode === this.ticket()!.workflowCode) return;
    if (!confirm(`ยืนยันเปลี่ยน Workflow เป็น ${this.newWorkflowCode}?`)) return;

    this.isSaving.set(true);
    this.ticketService.changeWorkflow(this.ticketId, this.newWorkflowCode).subscribe({
      next: () => {
        this.loadTicket();
        this.isSaving.set(false);
        this.notificationService.success('เปลี่ยน Workflow สำเร็จ');
      },
      error: (err: any) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || 'ไม่สามารถเปลี่ยน Workflow ได้');
      }
    });
  }

  approveTicket(): void {
    if (!confirm('ยืนยันอนุมัติ Ticket นี้?')) return;

    this.isSaving.set(true);
    this.ticketService.approveTicket(this.ticketId).subscribe({
      next: () => {
        this.loadTicket();
        this.isSaving.set(false);
        this.notificationService.success('อนุมัติสำเร็จ');
      },
      error: (err: any) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || 'ไม่สามารถอนุมัติได้');
      }
    });
  }

  rejectTicket(): void {
    if (!this.rejectionReason.trim()) {
      this.notificationService.warning('กรุณาระบุเหตุผลที่ปฏิเสธ');
      return;
    }
    if (!confirm('ยืนยันปฏิเสธ Ticket นี้?')) return;

    this.isSaving.set(true);
    this.ticketService.rejectTicket(this.ticketId, this.rejectionReason).subscribe({
      next: () => {
        this.loadTicket();
        this.rejectionReason = '';
        this.isSaving.set(false);
        this.notificationService.success('ปฏิเสธสำเร็จ');
      },
      error: (err: any) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || 'ไม่สามารถปฏิเสธได้');
      }
    });
  }

  getPriorityClass(priority: string): string {
    const classMap: Record<string, string> = {
      'low': 'bg-secondary',
      'medium': 'bg-info',
      'high': 'bg-warning text-dark',
      'urgent': 'bg-danger'
    };
    return classMap[priority] || 'bg-secondary';
  }

  getImageUrl(url: string): string {
    // ใช้ backend URL ตรงเพื่อหลีกเลี่ยงปัญหา proxy
    return url.startsWith('/api') 
      ? `http://localhost:3000${url}` 
      : url;
  }

  openImage(url: string): void {
    // ถ้าเป็น relative path ให้ใช้ backend URL ตรง
    const fullUrl = url.startsWith('/api') 
      ? `http://localhost:3000${url}` 
      : url;
    window.open(fullUrl, '_blank');
  }
}
