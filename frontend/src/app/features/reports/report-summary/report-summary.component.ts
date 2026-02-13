import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '@env/environment';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';
import { DatePipe, DecimalPipe } from '@angular/common';

interface ReportSummary {
  totalTickets: number;
  byStatus: { status: string; count: number }[];
  byCategory: { categoryId: number; categoryName: string; count: number }[];
  byTechnician: { technicianId: number; technicianName: string; count: number }[];
  dailyTrend: { date: string; count: number }[];
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Component({
  selector: 'app-report-summary',
  standalone: true,
  imports: [FormsModule, LoadingSpinnerComponent, DatePipe, DecimalPipe],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <div class="header-icon">
            <i class="bi bi-bar-chart-fill"></i>
          </div>
          <div class="header-text">
            <h1>รายงานสถิติ</h1>
            <p>ดูสถิติการแจ้งปัญหาทั้งหมด</p>
          </div>
        </div>
      </div>

      <!-- Filter Card -->
      <div class="filter-card">
        <div class="filter-row">
          <div class="filter-group">
            <label>วันที่เริ่มต้น</label>
            <input 
              type="date" 
              [(ngModel)]="startDate"
            >
          </div>
          <span class="filter-divider">ถึง</span>
          <div class="filter-group">
            <label>วันที่สิ้นสุด</label>
            <input 
              type="date" 
              [(ngModel)]="endDate"
            >
          </div>
          <div class="filter-actions">
            <button class="btn-search" (click)="loadReport()">
              <i class="bi bi-search"></i>
              <span class="hide-mobile">ค้นหา</span>
            </button>
            <button class="btn-export" (click)="exportExcel()">
              <i class="bi bi-file-excel"></i>
              <span class="hide-mobile">Export Excel</span>
            </button>
          </div>
        </div>
      </div>

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else if (report()) {
        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-card stat-total">
            <div class="stat-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ report()!.totalTickets }}</span>
              <span class="stat-label">Ticket ทั้งหมด</span>
            </div>
          </div>
          @for (stat of report()!.byStatus; track stat.status) {
            <div class="stat-card" [attr.data-status]="stat.status">
              <div class="stat-icon">
                @switch (stat.status) {
                  @case ('new') { <i class="bi bi-plus-circle"></i> }
                  @case ('in_progress') { <i class="bi bi-arrow-repeat"></i> }
                  @case ('done') { <i class="bi bi-check-circle"></i> }
                  @case ('cancel') { <i class="bi bi-x-circle"></i> }
                  @default { <i class="bi bi-circle"></i> }
                }
              </div>
              <div class="stat-content">
                <span class="stat-value">{{ stat.count }}</span>
                <span class="stat-label">{{ getStatusText(stat.status) }}</span>
              </div>
            </div>
          }
        </div>

        <!-- Charts Section -->
        <div class="charts-grid">
          <!-- By Category -->
          <div class="chart-card">
            <div class="card-header">
              <h3>
                <i class="bi bi-pie-chart me-2"></i>
                แยกตามประเภท
              </h3>
            </div>
            <div class="card-body">
              @for (cat of report()!.byCategory; track cat.categoryId) {
                <div class="progress-item">
                  <div class="progress-header">
                    <span class="progress-label">{{ cat.categoryName }}</span>
                    <span class="progress-value">{{ cat.count }}</span>
                  </div>
                  <div class="progress-bar-container">
                    <div 
                      class="progress-bar-fill"
                      [style.width.%]="getPercent(cat.count)"
                    ></div>
                  </div>
                  <span class="progress-percent">{{ getPercent(cat.count) | number:'1.0-0' }}%</span>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-inbox"></i>
                  <p>ไม่มีข้อมูล</p>
                </div>
              }
            </div>
          </div>

          <!-- By Technician -->
          <div class="chart-card">
            <div class="card-header">
              <h3>
                <i class="bi bi-people me-2"></i>
                แยกตามผู้รับผิดชอบ
              </h3>
            </div>
            <div class="card-body">
              @for (tech of report()!.byTechnician; track tech.technicianId) {
                <div class="progress-item">
                  <div class="progress-header">
                    <span class="progress-label">{{ tech.technicianName }}</span>
                    <span class="progress-value">{{ tech.count }}</span>
                  </div>
                  <div class="progress-bar-container green">
                    <div 
                      class="progress-bar-fill"
                      [style.width.%]="getPercent(tech.count)"
                    ></div>
                  </div>
                  <span class="progress-percent">{{ getPercent(tech.count) | number:'1.0-0' }}%</span>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-inbox"></i>
                  <p>ไม่มีข้อมูล</p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Daily Trend -->
        <div class="trend-card">
          <div class="card-header">
            <h3>
              <i class="bi bi-graph-up me-2"></i>
              แนวโน้มรายวัน
            </h3>
          </div>
          <div class="card-body">
            <div class="chart-container">
              <div class="chart-bars">
                @for (day of report()!.dailyTrend; track day.date) {
                  <div 
                    class="chart-bar"
                    [style.height.%]="getBarHeight(day.count)"
                    [title]="day.date + ': ' + day.count + ' tickets'"
                  >
                    <span class="bar-value">{{ day.count }}</span>
                  </div>
                }
              </div>
              <div class="chart-labels">
                @for (day of report()!.dailyTrend; track day.date; let i = $index) {
                  @if (i % 3 === 0 || i === report()!.dailyTrend.length - 1) {
                    <span>{{ day.date | date:'dd/MM' }}</span>
                  }
                }
              </div>
            </div>
          </div>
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

    .header-icon {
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

    .header-text h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .header-text p {
      margin: 0;
      font-size: 0.9rem;
      color: #64748b;
    }

    /* Filter Card */
    .filter-card {
      background: #fff;
      border-radius: 12px;
      padding: 1rem 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .filter-row {
      display: flex;
      align-items: flex-end;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .filter-group label {
      font-size: 0.8rem;
      color: #64748b;
      font-weight: 500;
    }

    .filter-group input {
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .filter-divider {
      color: #64748b;
      padding-bottom: 0.625rem;
    }

    .filter-actions {
      display: flex;
      gap: 0.5rem;
      margin-left: auto;
    }

    .btn-search, .btn-export {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .btn-search {
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff;
    }

    .btn-export {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .stat-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .stat-total .stat-icon {
      background: rgba(79, 70, 229, 0.1);
      color: #4f46e5;
    }

    .stat-card[data-status="new"] .stat-icon {
      background: rgba(6, 182, 212, 0.1);
      color: #06b6d4;
    }

    .stat-card[data-status="in_progress"] .stat-icon {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .stat-card[data-status="done"] .stat-icon {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .stat-card[data-status="cancel"] .stat-icon {
      background: rgba(148, 163, 184, 0.1);
      color: #94a3b8;
    }

    .stat-content {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 1.75rem;
      font-weight: 600;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.85rem;
      color: #64748b;
    }

    /* Charts Grid */
    .charts-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .chart-card, .trend-card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .card-header {
      padding: 1rem 1.25rem;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }

    .card-header h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      display: flex;
      align-items: center;
    }

    .card-body {
      padding: 1.25rem;
    }

    /* Progress Items */
    .progress-item {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 0.5rem;
      align-items: center;
      margin-bottom: 1rem;
    }

    .progress-item:last-child {
      margin-bottom: 0;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      grid-column: 1 / -1;
    }

    .progress-label {
      font-size: 0.9rem;
      font-weight: 500;
    }

    .progress-value {
      font-size: 0.9rem;
      color: #64748b;
    }

    .progress-bar-container {
      height: 8px;
      background: #e2e8f0;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #4f46e5, #818cf8);
      border-radius: 4px;
      transition: width 0.5s ease;
    }

    .progress-bar-container.green .progress-bar-fill {
      background: linear-gradient(90deg, #10b981, #34d399);
    }

    .progress-percent {
      font-size: 0.8rem;
      color: #64748b;
      text-align: right;
      min-width: 40px;
    }

    /* Chart Container */
    .chart-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 200px;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #4f46e5, #818cf8);
      border-radius: 4px 4px 0 0;
      min-height: 20px;
      position: relative;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .chart-bar:hover {
      transform: scaleY(1.05);
      transform-origin: bottom;
    }

    .bar-value {
      font-size: 0.65rem;
      color: #fff;
      padding-top: 4px;
      font-weight: 500;
    }

    .chart-labels {
      display: flex;
      justify-content: space-between;
      padding: 0 4px;
    }

    .chart-labels span {
      font-size: 0.75rem;
      color: #64748b;
    }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 2rem;
      color: #94a3b8;
    }

    .empty-state i {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .hide-mobile {
      display: inline;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .charts-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .page-container {
        padding: 1rem;
      }

      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .filter-row {
        flex-direction: column;
        align-items: stretch;
      }

      .filter-actions {
        margin-left: 0;
        width: 100%;
      }

      .filter-actions button {
        flex: 1;
        justify-content: center;
      }

      .filter-divider {
        display: none;
      }

      .hide-mobile {
        display: none;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .stat-card {
        padding: 1rem;
      }

      .stat-value {
        font-size: 1.5rem;
      }
    }
  `]
})
export class ReportSummaryComponent implements OnInit {
  private readonly http = inject(HttpClient);

  report = signal<ReportSummary | null>(null);
  isLoading = signal(false);

  startDate = '';
  endDate = '';

  ngOnInit(): void {
    // Default to last 30 days
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    this.endDate = today.toISOString().split('T')[0];
    this.startDate = thirtyDaysAgo.toISOString().split('T')[0];

    this.loadReport();
  }

  loadReport(): void {
    this.isLoading.set(true);

    let params = new HttpParams();
    if (this.startDate) params = params.set('startDate', this.startDate);
    if (this.endDate) params = params.set('endDate', this.endDate);

    this.http.get<ApiResponse<any>>(`${environment.apiUrl}/reports/summary`, { params }).subscribe({
      next: (res) => {
        const data = res.data;
        // Map from backend structure to frontend structure
        this.report.set({
          totalTickets: data.summary?.totalTickets || 0,
          byStatus: data.byStatus || [],
          byCategory: data.byCategory || [],
          byTechnician: [],
          dailyTrend: data.dailyTrend || []
        });
        // Load technician data separately
        this.loadTechnicianData();
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        // Mock data for demo
        this.report.set({
          totalTickets: 150,
          byStatus: [
            { status: 'new', count: 25 },
            { status: 'in_progress', count: 40 },
            { status: 'done', count: 80 },
            { status: 'cancel', count: 5 }
          ],
          byCategory: [
            { categoryId: 1, categoryName: 'IT', count: 60 },
            { categoryId: 2, categoryName: 'เครื่องจักร', count: 50 },
            { categoryId: 3, categoryName: 'อาคาร', count: 40 }
          ],
          byTechnician: [
            { technicianId: 1, technicianName: 'สมชาย', count: 45 },
            { technicianId: 2, technicianName: 'สมหญิง', count: 38 },
            { technicianId: 3, technicianName: 'สมศักดิ์', count: 42 }
          ],
          dailyTrend: this.generateMockTrend()
        });
      }
    });
  }

  generateMockTrend(): { date: string; count: number }[] {
    const trend = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      trend.push({
        date: date.toISOString().split('T')[0],
        count: Math.floor(Math.random() * 15) + 1
      });
    }
    return trend;
  }

  getPercent(count: number): number {
    const total = this.report()?.totalTickets || 1;
    return (count / total) * 100;
  }

  getBarHeight(count: number): number {
    const max = Math.max(...(this.report()?.dailyTrend.map(d => d.count) || [1]));
    return (count / max) * 100;
  }

  getStatusColor(status: string): string {
    const colorMap: Record<string, string> = {
      'new': 'text-info',
      'in_progress': 'text-warning',
      'done': 'text-success',
      'cancel': 'text-secondary'
    };
    return colorMap[status] || 'text-secondary';
  }

  getStatusText(status: string): string {
    const textMap: Record<string, string> = {
      'new': 'ใหม่',
      'in_progress': 'กำลังดำเนินการ',
      'done': 'เสร็จสิ้น',
      'cancel': 'ยกเลิก'
    };
    return textMap[status] || status;
  }

  loadTechnicianData(): void {
    let params = new HttpParams();
    if (this.startDate) params = params.set('startDate', this.startDate);
    if (this.endDate) params = params.set('endDate', this.endDate);

    this.http.get<ApiResponse<any[]>>(`${environment.apiUrl}/reports/technician-performance`, { params }).subscribe({
      next: (res) => {
        if (this.report() && res.data) {
          this.report.set({
            ...this.report()!,
            byTechnician: res.data.map(t => ({
              technicianId: t.technicianId,
              technicianName: t.technicianName,
              count: t.totalAssigned || 0
            }))
          });
        }
      }
    });
  }

  exportExcel(): void {
    if (!this.report()) {
      alert('ไม่มีข้อมูลสำหรับ export');
      return;
    }

    // Generate CSV content
    const report = this.report()!;
    let csv = '\uFEFF'; // BOM for Excel UTF-8
    csv += 'รายงานสถิติ Ticket\n';
    csv += `ช่วงวันที่: ${this.startDate} ถึง ${this.endDate}\n\n`;
    
    csv += 'สรุปรวม\n';
    csv += `Ticket ทั้งหมด,${report.totalTickets}\n\n`;
    
    csv += 'แยกตามสถานะ\n';
    csv += 'สถานะ,จำนวน\n';
    report.byStatus.forEach(s => {
      csv += `${this.getStatusText(s.status)},${s.count}\n`;
    });
    csv += '\n';
    
    csv += 'แยกตามประเภท\n';
    csv += 'ประเภท,จำนวน\n';
    report.byCategory.forEach(c => {
      csv += `${c.categoryName},${c.count}\n`;
    });
    csv += '\n';
    
    csv += 'แยกตามผู้รับผิดชอบ\n';
    csv += 'ชื่อ,จำนวน\n';
    report.byTechnician.forEach(t => {
      csv += `${t.technicianName},${t.count}\n`;
    });

    // Download file
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `report_${this.startDate}_${this.endDate}.csv`;
    link.click();
  }
}
