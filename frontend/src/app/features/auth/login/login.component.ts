import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { NotificationService } from '@core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-left">
        <div class="brand-section">
          <div class="brand-icon">
            <i class="bi bi-ticket-detailed"></i>
          </div>
          <h1 class="brand-title">Ticket System</h1>
          <p class="brand-subtitle">ระบบแจ้งปัญหาและติดตามงานซ่อม</p>
          
          <div class="features">
            <div class="feature-item">
              <i class="bi bi-lightning-charge"></i>
              <span>แจ้งปัญหาได้ทันที</span>
            </div>
            <div class="feature-item">
              <i class="bi bi-graph-up"></i>
              <span>ติดตามสถานะ Real-time</span>
            </div>
            <div class="feature-item">
              <i class="bi bi-chat-dots"></i>
              <span>รองรับ LINE Bot</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-card">
          <div class="login-header">
            <h2>เข้าสู่ระบบ</h2>
            <p>ยินดีต้อนรับกลับมา</p>
          </div>

          <form (ngSubmit)="onSubmit()" class="login-form">
            <div class="form-group">
              <label for="email" class="form-label">
                <i class="bi bi-envelope me-2"></i>อีเมล
              </label>
              <input 
                type="email" 
                class="form-control form-control-lg" 
                id="email"
                [(ngModel)]="email"
                name="email"
                placeholder="yourname@company.com"
                required
                autocomplete="email"
              >
            </div>

            <div class="form-group">
              <label for="password" class="form-label">
                <i class="bi bi-lock me-2"></i>รหัสผ่าน
              </label>
              <div class="password-input">
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  class="form-control form-control-lg" 
                  id="password"
                  [(ngModel)]="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  autocomplete="current-password"
                >
                <button 
                  type="button" 
                  class="password-toggle"
                  (click)="showPassword.set(!showPassword())"
                >
                  <i class="bi" [class.bi-eye]="!showPassword()" [class.bi-eye-slash]="showPassword()"></i>
                </button>
              </div>
            </div>

            @if (errorMessage()) {
              <div class="error-alert">
                <i class="bi bi-exclamation-triangle me-2"></i>
                {{ errorMessage() }}
              </div>
            }

            <button 
              type="submit" 
              class="btn btn-primary btn-lg w-100 login-btn"
              [disabled]="isLoading()"
            >
              @if (isLoading()) {
                <span class="spinner-border spinner-border-sm me-2"></span>
                กำลังเข้าสู่ระบบ...
              } @else {
                <i class="bi bi-box-arrow-in-right me-2"></i>
                เข้าสู่ระบบ
              }
            </button>
          </form>
          
          <div class="line-info">
            <i class="bi bi-line me-2"></i>
            <span>ผู้ใช้ LINE สามารถกดลิงก์จากแชท LINE เพื่อเข้าระบบได้เลย</span>
          </div>
          
          <div class="login-footer">
            <p>© 2026 Ticket System. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      display: flex;
    }

    .login-left {
      flex: 1;
      background: linear-gradient(135deg, #4f46e5 0%, #0891b2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      position: relative;
      overflow: hidden;
    }

    .login-left::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -50%;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    }

    .login-left::after {
      content: '';
      position: absolute;
      bottom: -50%;
      left: -50%;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
    }

    .brand-section {
      position: relative;
      z-index: 1;
      color: #fff;
      text-align: center;
      max-width: 400px;
    }

    .brand-icon {
      width: 100px;
      height: 100px;
      background: rgba(255,255,255,0.2);
      border-radius: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      font-size: 3rem;
      backdrop-filter: blur(10px);
    }

    .brand-title {
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .brand-subtitle {
      font-size: 1.1rem;
      opacity: 0.9;
      margin-bottom: 3rem;
    }

    .features {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .feature-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: rgba(255,255,255,0.1);
      padding: 1rem 1.5rem;
      border-radius: 12px;
      backdrop-filter: blur(10px);
    }

    .feature-item i {
      font-size: 1.5rem;
    }

    .login-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      background: #f8fafc;
    }

    .login-card {
      width: 100%;
      max-width: 420px;
      background: #fff;
      border-radius: 20px;
      padding: 2.5rem;
      box-shadow: 0 10px 40px rgba(0,0,0,0.08);
    }

    .login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .login-header h2 {
      font-size: 1.75rem;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 0.5rem;
    }

    .login-header p {
      color: #64748b;
      margin: 0;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-label {
      display: flex;
      align-items: center;
      font-weight: 500;
      color: #374151;
      margin-bottom: 0.5rem;
    }

    .form-control {
      font-family: 'Kanit', sans-serif;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 0.875rem 1rem;
      transition: all 0.2s ease;
    }

    .form-control:focus {
      border-color: #4f46e5;
      box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
    }

    .form-control::placeholder {
      color: #94a3b8;
    }

    .password-input {
      position: relative;
    }

    .password-input .form-control {
      padding-right: 50px;
    }

    .password-toggle {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #64748b;
      cursor: pointer;
      font-size: 1.1rem;
    }

    .password-toggle:hover {
      color: #4f46e5;
    }

    .error-alert {
      background: #fef2f2;
      color: #dc2626;
      padding: 0.875rem 1rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
    }

    .login-btn {
      font-size: 1rem;
      padding: 0.875rem 1.5rem;
      border-radius: 12px;
      font-weight: 500;
      background: linear-gradient(135deg, #4f46e5, #3730a3);
      border: none;
      transition: all 0.2s ease;
    }

    .login-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);
    }

    .login-btn:disabled {
      opacity: 0.7;
    }

    .line-info {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 10px;
      padding: 0.75rem 1rem;
      margin-top: 1.5rem;
      font-size: 0.85rem;
      color: #166534;
    }

    .line-info i {
      font-size: 1.2rem;
      color: #00B900;
    }

    .login-footer {
      text-align: center;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    .login-footer p {
      color: #94a3b8;
      font-size: 0.8rem;
      margin: 0;
    }

    /* Responsive */
    @media (max-width: 992px) {
      .login-left {
        display: none;
      }

      .login-right {
        background: linear-gradient(135deg, #4f46e5 0%, #0891b2 100%);
        padding: 1.5rem;
      }

      .login-card {
        padding: 2rem;
      }
    }

    @media (max-width: 480px) {
      .login-right {
        padding: 1rem;
      }

      .login-card {
        padding: 1.5rem;
        border-radius: 16px;
      }

      .login-header h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notificationService = inject(NotificationService);

  email = '';
  password = '';
  showPassword = signal(false);
  isLoading = signal(false);
  errorMessage = signal('');

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage.set('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.notificationService.success('เข้าสู่ระบบสำเร็จ');
        this.router.navigate(['/admin']);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          error.error?.message || 'เข้าสู่ระบบไม่สำเร็จ กรุณาตรวจสอบอีเมลและรหัสผ่าน'
        );
      }
    });
  }
}
