import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SlicePipe } from '@angular/common';
import { TicketService, Ticket, TicketFilter, Category } from '../services/ticket.service';
import { CategoryService } from '../services/category.service';
import { UserService } from '../services/user.service';
import { DepartmentService, Department } from '../services/department.service';
import { SocketService } from '@core/services/socket.service';
import { SoundService } from '@core/services/sound.service';
import { NotificationService } from '@core/services/notification.service';
import { StatusBadgeComponent } from '@shared/components/status-badge/status-badge.component';
import { CategoryBadgeComponent } from '@shared/components/category-badge/category-badge.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';
import { ThaiDatePipe } from '@shared/pipes/thai-date.pipe';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [
    RouterLink, 
    FormsModule, 
    SlicePipe,
    StatusBadgeComponent, 
    CategoryBadgeComponent, 
    LoadingSpinnerComponent,
    ThaiDatePipe
  ],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-list-task"></i>
          </div>
          <div>
            <h1>รายการ Ticket</h1>
            <p>จัดการและติดตามสถานะ Ticket ทั้งหมด</p>
          </div>
        </div>
        <div class="page-actions">
          <span class="total-badge">
            <i class="bi bi-ticket-detailed"></i>
            ทั้งหมด {{ total() }}
          </span>
          <button class="btn-refresh" (click)="loadTickets()">
            <i class="bi bi-arrow-clockwise"></i>
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="filter-card">
        <div class="filter-grid">
          <div class="filter-item filter-search">
            <label>ค้นหา</label>
            <div class="search-input">
              <i class="bi bi-search"></i>
              <input 
                type="text" 
                placeholder="ชื่อ, หัวข้อ, เลขที่..."
                [(ngModel)]="filter.search"
                (input)="onFilterChange()"
              >
            </div>
          </div>
          <div class="filter-item">
            <label>สถานะ</label>
            <select [(ngModel)]="filter.status" (change)="onFilterChange()">
              <option value="">ทั้งหมด</option>
              <option value="new">ใหม่</option>
              <option value="pending_approval">รออนุมัติ</option>
              <option value="approved">อนุมัติแล้ว</option>
              <option value="in_progress">กำลังดำเนินการ</option>
              <option value="done">เสร็จสิ้น</option>
              <option value="cancel">ยกเลิก</option>
            </select>
          </div>
          <div class="filter-item">
            <label>Workflow</label>
            <select [(ngModel)]="filter.workflowCode" (change)="onFilterChange()">
              <option value="">ทั้งหมด</option>
              <option value="WO">WO - Work Order</option>
              <option value="WR">WR - Work Request</option>
            </select>
          </div>
          <div class="filter-item">
            <label>ประเภท</label>
            <select [(ngModel)]="filter.categoryId" (change)="onFilterChange()">
              <option [ngValue]="undefined">ทั้งหมด</option>
              @for (cat of categories(); track cat.id) {
                <option [ngValue]="cat.id">{{ cat.name }}</option>
              }
            </select>
          </div>
          <div class="filter-item">
            <label>ผู้รับผิดชอบ</label>
            <select [(ngModel)]="filter.assignedTo" (change)="onFilterChange()">
              <option [ngValue]="undefined">ทั้งหมด</option>
              @for (tech of technicians(); track tech.id) {
                <option [ngValue]="tech.id">{{ tech.displayName }}</option>
              }
            </select>
          </div>
          <div class="filter-item filter-actions">
            <button class="btn-clear" (click)="clearFilter()">
              <i class="bi bi-x-lg"></i>
              <span class="hide-mobile">ล้าง</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Ticket Table / Cards -->
      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Desktop Table -->
        <div class="data-table hide-mobile">
          <table>
            <thead>
              <tr>
                <th style="width: 120px;">เลขที่</th>
                <th>หัวข้อ</th>
                <th style="width: 130px;">ผู้แจ้ง</th>
                <th style="width: 120px;">ประเภท</th>
                <th style="width: 130px;">สถานะ</th>
                <th style="width: 130px;">ผู้รับผิดชอบ</th>
                <th style="width: 140px;">วันที่แจ้ง</th>
                <th style="width: 80px;">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              @for (ticket of tickets(); track ticket.id) {
                <tr class="ticket-row" [routerLink]="['/admin/tickets', ticket.id]">
                  <td>
                    <div class="ticket-no-cell">
                      <span class="wf-badge" [attr.data-wf]="ticket.workflowCode || 'WO'">{{ ticket.workflowCode || 'WO' }}</span>
                      <span class="ticket-no">{{ ticket.ticketNo || '#' + ticket.id }}</span>
                    </div>
                  </td>
                  <td>
                    <div class="ticket-info">
                      <span class="ticket-subject">{{ ticket.subject }}</span>
                      <span class="ticket-desc">{{ ticket.description | slice:0:60 }}...</span>
                    </div>
                  </td>
                  <td>{{ ticket.userName }}</td>
                  <td>
                    @if (ticket.category) {
                      <app-category-badge [category]="ticket.category"></app-category-badge>
                    } @else {
                      <span class="text-muted">-</span>
                    }
                  </td>
                  <td>
                    <app-status-badge [status]="ticket.status"></app-status-badge>
                  </td>
                  <td>
                    @if (ticket.assignee) {
                      <span class="assignee-name">{{ ticket.assignee.displayName }}</span>
                    } @else {
                      <span class="text-muted">-</span>
                    }
                  </td>
                  <td>
                    <span class="date-text">{{ ticket.createdAt | thaiDate:'long' }}</span>
                  </td>
                  <td>
                    <button 
                      class="btn-view" 
                      [routerLink]="['/admin/tickets', ticket.id]"
                      (click)="$event.stopPropagation()"
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="8" class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>ไม่พบข้อมูล Ticket</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="mobile-cards hide-desktop">
          @for (ticket of tickets(); track ticket.id) {
            <div class="ticket-card" [routerLink]="['/admin/tickets', ticket.id]">
              <div class="ticket-card-header">
                <div class="ticket-no-cell">
                  <span class="wf-badge" [attr.data-wf]="ticket.workflowCode || 'WO'">{{ ticket.workflowCode || 'WO' }}</span>
                  <span class="ticket-no">{{ ticket.ticketNo || '#' + ticket.id }}</span>
                </div>
                <app-status-badge [status]="ticket.status"></app-status-badge>
              </div>
              <h4 class="ticket-card-subject">{{ ticket.subject }}</h4>
              <p class="ticket-card-desc">{{ ticket.description | slice:0:80 }}...</p>
              <div class="ticket-card-meta">
                @if (ticket.category) {
                  <app-category-badge [category]="ticket.category"></app-category-badge>
                }
                <span class="ticket-card-date">
                  <i class="bi bi-clock"></i>
                  {{ ticket.createdAt | thaiDate:'short' }}
                </span>
              </div>
              @if (ticket.assignee) {
                <div class="ticket-card-assignee">
                  <i class="bi bi-person-check"></i>
                  {{ ticket.assignee.displayName }}
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state-card">
              <i class="bi bi-inbox"></i>
              <p>ไม่พบข้อมูล Ticket</p>
            </div>
          }
        </div>

        <!-- Pagination -->
        @if (totalPages() > 1) {
          <div class="pagination-container">
            <button 
              class="page-btn" 
              [disabled]="currentPage() === 1"
              (click)="goToPage(currentPage() - 1)"
            >
              <i class="bi bi-chevron-left"></i>
            </button>
            @for (page of pages(); track page) {
              <button 
                class="page-btn" 
                [class.active]="page === currentPage()"
                (click)="goToPage(page)"
              >
                {{ page }}
              </button>
            }
            <button 
              class="page-btn" 
              [disabled]="currentPage() === totalPages()"
              (click)="goToPage(currentPage() + 1)"
            >
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        }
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
      flex-wrap: wrap;
      gap: 1rem;
    }

    .page-title {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .title-icon {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.5rem;
    }

    .page-title h1 {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
      color: #1e293b;
    }

    .page-title p {
      margin: 0;
      color: #64748b;
      font-size: 0.9rem;
    }

    .page-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .total-badge {
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn-refresh {
      width: 42px;
      height: 42px;
      border: none;
      background: #fff;
      border-radius: 10px;
      color: #64748b;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      transition: all 0.2s;
    }

    .btn-refresh:hover {
      background: #f1f5f9;
      color: #4f46e5;
    }

    /* Filter Card */
    .filter-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .filter-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr auto;
      gap: 1rem;
      align-items: end;
    }

    .filter-item label {
      display: block;
      font-size: 0.8rem;
      color: #64748b;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    .search-input {
      position: relative;
    }

    .search-input i {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #94a3b8;
    }

    .search-input input {
      width: 100%;
      padding: 0.625rem 1rem 0.625rem 2.75rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .filter-item select {
      width: 100%;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      background: #fff;
    }

    .btn-clear {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      background: #fff;
      border-radius: 8px;
      color: #64748b;
      cursor: pointer;
      font-family: 'Kanit', sans-serif;
    }

    .btn-clear:hover {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }

    /* Data Table */
    .data-table {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .data-table table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table thead {
      background: #f8fafc;
    }

    .data-table th {
      padding: 1rem;
      text-align: left;
      font-weight: 500;
      color: #64748b;
      font-size: 0.85rem;
      border-bottom: 1px solid #e2e8f0;
    }

    .data-table td {
      padding: 1rem;
      border-bottom: 1px solid #f1f5f9;
      vertical-align: middle;
    }

    .ticket-row {
      cursor: pointer;
      transition: background 0.2s;
    }

    .ticket-row:hover {
      background: #f8fafc;
    }

    .ticket-no {
      font-weight: 600;
      color: #4f46e5;
    }

    .ticket-no-cell {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    .wf-badge {
      font-size: 0.65rem;
      font-weight: 700;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      letter-spacing: 0.5px;
    }

    .wf-badge[data-wf="WO"] {
      background: rgba(79, 70, 229, 0.15);
      color: #4f46e5;
    }

    .wf-badge[data-wf="WR"] {
      background: rgba(245, 158, 11, 0.15);
      color: #d97706;
    }

    .ticket-info {
      display: flex;
      flex-direction: column;
    }

    .ticket-subject {
      font-weight: 500;
      color: #1e293b;
    }

    .ticket-desc {
      font-size: 0.8rem;
      color: #94a3b8;
    }

    .assignee-name {
      font-size: 0.875rem;
    }

    .date-text {
      font-size: 0.8rem;
      color: #64748b;
    }

    .text-muted {
      color: #94a3b8;
    }

    .btn-view {
      width: 36px;
      height: 36px;
      border: 1px solid #e2e8f0;
      background: #fff;
      border-radius: 8px;
      color: #4f46e5;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-view:hover {
      background: #4f46e5;
      color: #fff;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #94a3b8;
    }

    .empty-state i {
      font-size: 3rem;
      margin-bottom: 1rem;
      display: block;
    }

    /* Mobile Cards */
    .mobile-cards {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .ticket-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: all 0.2s;
    }

    .ticket-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .ticket-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .ticket-card-subject {
      font-size: 1rem;
      font-weight: 500;
      margin: 0 0 0.5rem;
      color: #1e293b;
    }

    .ticket-card-desc {
      font-size: 0.85rem;
      color: #64748b;
      margin: 0 0 0.75rem;
    }

    .ticket-card-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .ticket-card-date {
      font-size: 0.8rem;
      color: #94a3b8;
    }

    .ticket-card-assignee {
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid #f1f5f9;
      font-size: 0.85rem;
      color: #4f46e5;
    }

    .empty-state-card {
      background: #fff;
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
      color: #94a3b8;
    }

    .empty-state-card i {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    /* Pagination */
    .pagination-container {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }

    .page-btn {
      width: 40px;
      height: 40px;
      border: 1px solid #e2e8f0;
      background: #fff;
      border-radius: 8px;
      color: #64748b;
      cursor: pointer;
      font-family: 'Kanit', sans-serif;
      transition: all 0.2s;
    }

    .page-btn:hover:not(:disabled) {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }

    .page-btn.active {
      background: #4f46e5;
      border-color: #4f46e5;
      color: #fff;
    }

    .page-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .filter-grid {
        grid-template-columns: 1fr 1fr;
      }

      .filter-search {
        grid-column: span 2;
      }

      .filter-actions {
        grid-column: span 2;
        justify-self: end;
      }
    }

    @media (max-width: 768px) {
      .page-container {
        padding: 1rem;
      }

      .hide-mobile {
        display: none !important;
      }

      .filter-grid {
        grid-template-columns: 1fr;
      }

      .filter-search,
      .filter-actions {
        grid-column: 1;
      }

      .filter-actions {
        justify-self: stretch;
      }

      .btn-clear {
        width: 100%;
        justify-content: center;
      }
    }

    @media (min-width: 769px) {
      .hide-desktop {
        display: none !important;
      }
    }
  `]
})
export class TicketListComponent implements OnInit, OnDestroy {
  private readonly ticketService = inject(TicketService);
  private readonly categoryService = inject(CategoryService);
  private readonly userService = inject(UserService);
  private readonly socketService = inject(SocketService);
  private readonly soundService = inject(SoundService);
  private readonly notificationService = inject(NotificationService);

  tickets = signal<Ticket[]>([]);
  categories = signal<Category[]>([]);
  technicians = signal<{ id: number; displayName: string }[]>([]);
  
  isLoading = signal(false);
  total = signal(0);
  currentPage = signal(1);
  limit = 10;

  filter: TicketFilter = {
    status: '',
    search: '',
    workflowCode: '',
    page: 1,
    limit: this.limit
  };

  private filterTimeout: any;

  totalPages = () => Math.ceil(this.total() / this.limit);
  pages = () => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];
    
    let start = Math.max(1, current - 2);
    let end = Math.min(total, current + 2);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  ngOnInit(): void {
    this.loadTickets();
    this.loadCategories();
    this.loadTechnicians();
    this.setupSocketListeners();
  }

  ngOnDestroy(): void {
    this.socketService.off('ticket:new');
    this.socketService.off('ticket:updated');
  }

  loadTickets(): void {
    this.isLoading.set(true);
    this.ticketService.getTickets(this.filter).subscribe({
      next: (response) => {
        this.tickets.set(response.data);
        this.total.set(response.total);
        this.currentPage.set(response.page);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error('ไม่สามารถโหลดข้อมูลได้');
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

  setupSocketListeners(): void {
    this.socketService.connect();

    this.socketService.on<{ ticket: Ticket }>('ticket:new', (data) => {
      this.tickets.update(tickets => [data.ticket, ...tickets]);
      this.total.update(t => t + 1);
      this.soundService.playNotification();
      this.notificationService.info(`Ticket ใหม่: ${data.ticket.subject}`);
    });

    this.socketService.on<{ ticketId: number; changes: Partial<Ticket> }>('ticket:updated', (data) => {
      this.tickets.update(tickets =>
        tickets.map(t => t.id === data.ticketId ? { ...t, ...data.changes } : t)
      );
    });
  }

  onFilterChange(): void {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => {
      this.filter.page = 1;
      this.loadTickets();
    }, 300);
  }

  clearFilter(): void {
    this.filter = {
      status: '',
      search: '',
      workflowCode: '',
      page: 1,
      limit: this.limit
    };
    this.loadTickets();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.filter.page = page;
    this.loadTickets();
  }
}
