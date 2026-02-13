import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { TicketService, Ticket, Category } from '../admin/services/ticket.service';
import { CategoryService } from '../admin/services/category.service';
import { SocketService } from '@core/services/socket.service';
import { SoundService } from '@core/services/sound.service';
import { StatusBadgeComponent } from '@shared/components/status-badge/status-badge.component';
import { CategoryBadgeComponent } from '@shared/components/category-badge/category-badge.component';
import { ThaiDatePipe } from '@shared/pipes/thai-date.pipe';
import { DatePipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatusBadgeComponent, CategoryBadgeComponent, ThaiDatePipe, DatePipe, SlicePipe],
  template: `
    <div class="dashboard-container">
      <!-- Header -->
      <header class="dashboard-header">
        <div class="header-content">
          <div class="header-left">
            <div class="header-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="header-text">
              <h1>ระบบแจ้งปัญหา</h1>
              <span class="header-subtitle">Real-time Dashboard</span>
            </div>
          </div>
          <div class="header-right">
            <div class="connection-badge" [class.connected]="socketService.connected()">
              @if (socketService.connected()) {
                <i class="bi bi-wifi"></i>
                <span class="hide-mobile">เชื่อมต่อแล้ว</span>
              } @else {
                <i class="bi bi-wifi-off animate-pulse"></i>
                <span class="hide-mobile">ขาดการเชื่อมต่อ</span>
              }
            </div>
            <div class="clock">
              <i class="bi bi-clock"></i>
              <span>{{ currentTime() | date:'HH:mm:ss' }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Stats Summary -->
      <section class="stats-section">
        <div class="stats-grid">
          <div class="stat-card stat-new">
            <div class="stat-icon">
              <i class="bi bi-inbox-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().new }}</span>
              <span class="stat-label">Ticket ใหม่</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-progress">
            <div class="stat-icon">
              <i class="bi bi-hourglass-split"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().inProgress }}</span>
              <span class="stat-label">กำลังดำเนินการ</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-done">
            <div class="stat-icon">
              <i class="bi bi-check-circle-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().done }}</span>
              <span class="stat-label">เสร็จสิ้น</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-total">
            <div class="stat-icon">
              <i class="bi bi-clipboard-data-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().total }}</span>
              <span class="stat-label">ทั้งหมดวันนี้</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
        </div>
      </section>

      <!-- Ticket List -->
      <section class="tickets-section">
        <div class="tickets-grid">
          <!-- Active Tickets (New + In Progress) -->
          <div class="tickets-column active-column">
            <div class="column-header">
              <div class="column-title">
                <i class="bi bi-exclamation-circle-fill"></i>
                <span>Ticket ที่ต้องดำเนินการ</span>
              </div>
              <span class="column-count">{{ activeTickets().length }}</span>
            </div>
            <div class="tickets-scroll">
              @for (ticket of activeTickets(); track ticket.id) {
                <div class="ticket-card" [class.is-new]="ticket.status === 'new'" [class.animate-slide-in]="ticket.isNew">
                  <div class="ticket-header">
                    <span class="ticket-no">#{{ ticket.id }}</span>
                    <app-status-badge [status]="ticket.status"></app-status-badge>
                  </div>
                  <div class="ticket-body">
                    <h5 class="ticket-subject">{{ ticket.subject }}</h5>
                    <p class="ticket-desc">{{ ticket.description | slice:0:80 }}{{ ticket.description.length > 80 ? '...' : '' }}</p>
                    <div class="ticket-meta">
                      @if (ticket.category) {
                        <app-category-badge [category]="ticket.category"></app-category-badge>
                      }
                      <span class="ticket-time">
                        <i class="bi bi-clock"></i>
                        {{ ticket.createdAt | thaiDate:'long' }}
                      </span>
                    </div>
                    @if (ticket.assignee) {
                      <div class="ticket-assignee">
                        <i class="bi bi-person-check-fill"></i>
                        {{ ticket.assignee.displayName }}
                      </div>
                    }
                  </div>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-check2-all"></i>
                  <p>ไม่มี Ticket ที่ต้องดำเนินการ</p>
                </div>
              }
            </div>
          </div>

          <!-- Recent Completed -->
          <div class="tickets-column completed-column">
            <div class="column-header">
              <div class="column-title">
                <i class="bi bi-check2-all"></i>
                <span>เสร็จสิ้นล่าสุด</span>
              </div>
              <span class="column-count">{{ completedTickets().length }}</span>
            </div>
            <div class="tickets-scroll">
              @for (ticket of completedTickets(); track ticket.id) {
                <div class="completed-item">
                  <div class="completed-header">
                    <span class="ticket-no">#{{ ticket.id }}</span>
                    <span class="completed-time">{{ ticket.closedAt | thaiDate:'time' }}</span>
                  </div>
                  <div class="completed-subject">{{ ticket.subject }}</div>
                </div>
              } @empty {
                <div class="empty-state small">
                  <i class="bi bi-inbox"></i>
                  <p>ยังไม่มีงานที่เสร็จสิ้น</p>
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: #fff;
      padding: 1.25rem;
      font-family: 'Kanit', sans-serif;
    }

    /* Header */
    .dashboard-header {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 1rem 1.5rem;
      margin-bottom: 1.25rem;
      backdrop-filter: blur(10px);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .header-icon {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #4f46e5, #06b6d4);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .header-text h1 {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
    }

    .header-subtitle {
      font-size: 0.8rem;
      opacity: 0.7;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .connection-badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(239, 68, 68, 0.2);
      color: #fca5a5;
      border-radius: 50px;
      font-size: 0.85rem;
    }

    .connection-badge.connected {
      background: rgba(16, 185, 129, 0.2);
      color: #6ee7b7;
    }

    .clock {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(255,255,255,0.1);
      border-radius: 50px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 1.1rem;
    }

    /* Stats Section */
    .stats-section {
      margin-bottom: 1.25rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }

    .stat-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      position: relative;
      overflow: hidden;
      backdrop-filter: blur(10px);
      transition: transform 0.2s ease;
    }

    .stat-card:hover {
      transform: translateY(-2px);
    }

    .stat-icon {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .stat-new .stat-icon { background: rgba(6, 182, 212, 0.2); color: #22d3ee; }
    .stat-progress .stat-icon { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
    .stat-done .stat-icon { background: rgba(16, 185, 129, 0.2); color: #34d399; }
    .stat-total .stat-icon { background: rgba(79, 70, 229, 0.2); color: #818cf8; }

    .stat-content {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 600;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.85rem;
      opacity: 0.7;
      margin-top: 0.25rem;
    }

    .stat-decoration {
      position: absolute;
      right: -20px;
      bottom: -20px;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      opacity: 0.1;
    }

    .stat-new .stat-decoration { background: #22d3ee; }
    .stat-progress .stat-decoration { background: #fbbf24; }
    .stat-done .stat-decoration { background: #34d399; }
    .stat-total .stat-decoration { background: #818cf8; }

    /* Tickets Section */
    .tickets-section {
      flex: 1;
    }

    .tickets-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.25rem;
      height: calc(100vh - 280px);
    }

    .tickets-column {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .column-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.25rem;
      background: rgba(255,255,255,0.05);
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }

    .column-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
    }

    .column-count {
      background: rgba(255,255,255,0.1);
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      font-size: 0.85rem;
    }

    .tickets-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
    }

    /* Ticket Card */
    .ticket-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      padding: 1rem;
      margin-bottom: 0.75rem;
      transition: all 0.2s ease;
    }

    .ticket-card:hover {
      background: rgba(255,255,255,0.08);
      transform: translateX(4px);
    }

    .ticket-card.is-new {
      border-left: 3px solid #22d3ee;
      animation: glow 2s infinite;
    }

    @keyframes glow {
      0%, 100% { box-shadow: 0 0 10px rgba(34, 211, 238, 0.3); }
      50% { box-shadow: 0 0 25px rgba(34, 211, 238, 0.5); }
    }

    .ticket-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .ticket-no {
      font-weight: 600;
      color: #22d3ee;
    }

    .ticket-subject {
      font-size: 1rem;
      font-weight: 500;
      margin: 0 0 0.5rem;
      line-height: 1.4;
    }

    .ticket-desc {
      font-size: 0.85rem;
      opacity: 0.7;
      margin: 0 0 0.75rem;
      line-height: 1.5;
    }

    .ticket-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .ticket-time {
      font-size: 0.8rem;
      opacity: 0.6;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .ticket-assignee {
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.1);
      font-size: 0.85rem;
      color: #60a5fa;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Completed Items */
    .completed-item {
      background: rgba(255,255,255,0.03);
      border-left: 3px solid #34d399;
      padding: 0.875rem 1rem;
      border-radius: 0 8px 8px 0;
      margin-bottom: 0.5rem;
    }

    .completed-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.25rem;
    }

    .completed-time {
      font-size: 0.75rem;
      opacity: 0.6;
    }

    .completed-subject {
      font-size: 0.9rem;
      opacity: 0.8;
    }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      opacity: 0.5;
    }

    .empty-state i {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .empty-state.small {
      padding: 2rem 1rem;
    }

    .empty-state.small i {
      font-size: 2rem;
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .tickets-grid {
        grid-template-columns: 1fr;
        height: auto;
      }

      .tickets-column {
        max-height: 400px;
      }
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 1rem;
      }

      .header-content {
        flex-direction: column;
        align-items: flex-start;
      }

      .header-right {
        width: 100%;
        justify-content: space-between;
      }

      .stats-grid {
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
      }

      .stat-card {
        padding: 1rem;
      }

      .stat-value {
        font-size: 1.5rem;
      }

      .hide-mobile {
        display: none;
      }

      .tickets-column {
        max-height: 350px;
      }
    }

    @media (max-width: 480px) {
      .stat-icon {
        width: 40px;
        height: 40px;
        font-size: 1.2rem;
      }

      .header-icon {
        width: 40px;
        height: 40px;
        font-size: 1.2rem;
      }

      .header-text h1 {
        font-size: 1.25rem;
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  private readonly ticketService = inject(TicketService);
  private readonly categoryService = inject(CategoryService);
  protected readonly socketService = inject(SocketService);
  private readonly soundService = inject(SoundService);

  tickets = signal<(Ticket & { isNew?: boolean })[]>([]);
  currentTime = signal(new Date());
  
  private clockInterval: any;

  stats = () => {
    const all = this.tickets();
    return {
      new: all.filter(t => t.status === 'new').length,
      inProgress: all.filter(t => t.status === 'in_progress').length,
      done: all.filter(t => t.status === 'done').length,
      total: all.length
    };
  };

  activeTickets = () => this.tickets()
    .filter(t => t.status === 'new' || t.status === 'in_progress')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  completedTickets = () => this.tickets()
    .filter(t => t.status === 'done')
    .sort((a, b) => new Date(b.closedAt || b.updatedAt).getTime() - new Date(a.closedAt || a.updatedAt).getTime())
    .slice(0, 10);

  ngOnInit(): void {
    this.loadTodayTickets();
    this.setupSocketListeners();
    this.startClock();
  }

  ngOnDestroy(): void {
    clearInterval(this.clockInterval);
    this.socketService.off('ticket:new');
    this.socketService.off('ticket:updated');
  }

  loadTodayTickets(): void {
    this.ticketService.getTickets({ limit: 100 }).subscribe({
      next: (response) => this.tickets.set(response.data)
    });
  }

  setupSocketListeners(): void {
    this.socketService.connect();

    this.socketService.on<Ticket>('ticket:new', (ticket) => {
      const newTicket = { ...ticket, isNew: true };
      this.tickets.update(tickets => [newTicket, ...tickets]);
      this.soundService.playNotification();
      
      // Remove animation flag after delay
      setTimeout(() => {
        this.tickets.update(tickets => 
          tickets.map(t => t.id === newTicket.id ? { ...t, isNew: false } : t)
        );
      }, 3000);
    });

    this.socketService.on<Ticket>('ticket:updated', (ticket) => {
      this.tickets.update(tickets =>
        tickets.map(t => t.id === ticket.id ? { ...t, ...ticket } : t)
      );
    });
  }

  startClock(): void {
    this.clockInterval = setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }
}
