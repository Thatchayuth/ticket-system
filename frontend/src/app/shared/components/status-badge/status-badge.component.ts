import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [NgClass],
  template: `
    <span class="badge" [ngClass]="statusClass()">
      {{ statusText() }}
    </span>
  `,
  styles: [`
    .badge { font-size: 0.85em; }
  `]
})
export class StatusBadgeComponent {
  status = input.required<string>();

  statusClass() {
    const statusMap: Record<string, string> = {
      'new': 'bg-info',
      'pending_approval': 'bg-warning text-dark',
      'approved': 'bg-success',
      'in_progress': 'bg-primary',
      'done': 'bg-success',
      'cancel': 'bg-secondary'
    };
    return statusMap[this.status()] || 'bg-secondary';
  }

  statusText() {
    const textMap: Record<string, string> = {
      'new': 'ใหม่',
      'pending_approval': 'รออนุมัติ',
      'approved': 'อนุมัติแล้ว',
      'in_progress': 'กำลังดำเนินการ',
      'done': 'เสร็จสิ้น',
      'cancel': 'ยกเลิก'
    };
    return textMap[this.status()] || this.status();
  }
}
