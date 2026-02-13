import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { NotificationService } from '@core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1100;">
      @for (toast of notificationService.toasts(); track toast.id) {
        <div 
          class="toast show animate-slide-in" 
          [ngClass]="getToastClass(toast.type)"
          role="alert"
        >
          <div class="toast-header">
            <i class="bi me-2" [ngClass]="getIconClass(toast.type)"></i>
            <strong class="me-auto">{{ getTitle(toast.type) }}</strong>
            <button 
              type="button" 
              class="btn-close" 
              (click)="notificationService.remove(toast.id)"
            ></button>
          </div>
          <div class="toast-body">
            {{ toast.message }}
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast { min-width: 280px; }
    .toast-success { border-left: 4px solid #198754; }
    .toast-error { border-left: 4px solid #dc3545; }
    .toast-warning { border-left: 4px solid #ffc107; }
    .toast-info { border-left: 4px solid #0dcaf0; }
  `]
})
export class ToastContainerComponent {
  protected readonly notificationService = inject(NotificationService);

  getToastClass(type: string): string {
    return `toast-${type}`;
  }

  getIconClass(type: string): string {
    const iconMap: Record<string, string> = {
      'success': 'bi-check-circle-fill text-success',
      'error': 'bi-x-circle-fill text-danger',
      'warning': 'bi-exclamation-triangle-fill text-warning',
      'info': 'bi-info-circle-fill text-info'
    };
    return iconMap[type] || 'bi-bell';
  }

  getTitle(type: string): string {
    const titleMap: Record<string, string> = {
      'success': 'สำเร็จ',
      'error': 'ข้อผิดพลาด',
      'warning': 'คำเตือน',
      'info': 'แจ้งเตือน'
    };
    return titleMap[type] || 'แจ้งเตือน';
  }
}
