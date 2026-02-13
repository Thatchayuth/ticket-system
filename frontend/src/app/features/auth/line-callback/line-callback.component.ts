import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { NotificationService } from '@core/services/notification.service';

@Component({
  selector: 'app-line-callback',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="callback-wrapper">
      <div class="callback-card">
        @if (isLoading()) {
          <div class="loading-state">
            <div class="spinner-border text-success" role="status"></div>
            <h3>กำลังเข้าสู่ระบบผ่าน LINE...</h3>
            <p class="text-muted">กรุณารอสักครู่</p>
          </div>
        }
        
        @if (errorMessage()) {
          <div class="error-state">
            <i class="bi bi-exclamation-circle text-danger"></i>
            <h3>เกิดข้อผิดพลาด</h3>
            <p class="text-muted">{{ errorMessage() }}</p>
            <a routerLink="/login" class="btn btn-primary mt-3">
              <i class="bi bi-arrow-left me-2"></i>กลับหน้า Login
            </a>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .callback-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #00B900 0%, #00C300 100%);
      padding: 2rem;
    }

    .callback-card {
      background: white;
      border-radius: 20px;
      padding: 3rem;
      text-align: center;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      max-width: 400px;
      width: 100%;
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .loading-state .spinner-border {
      width: 3rem;
      height: 3rem;
    }

    .loading-state h3 {
      margin: 0;
      font-weight: 600;
      color: #333;
    }

    .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .error-state i {
      font-size: 3rem;
    }

    .error-state h3 {
      margin: 0;
      font-weight: 600;
      color: #333;
    }
  `]
})
export class LineCallbackComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly notificationService = inject(NotificationService);

  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit() {
    // Get lineUserId from query params (from LINE message link)
    const lineUserId = this.route.snapshot.queryParamMap.get('lineUserId');
    const redirect = this.route.snapshot.queryParamMap.get('redirect');
    
    if (lineUserId) {
      this.loginWithLineUserId(lineUserId, redirect);
    } else {
      this.isLoading.set(false);
      this.errorMessage.set('ไม่พบข้อมูล LINE กรุณาเข้าผ่านลิงก์จาก LINE');
    }
  }

  private loginWithLineUserId(lineUserId: string, redirect: string | null) {
    this.authService.loginWithLine(lineUserId).subscribe({
      next: () => {
        this.notificationService.success('เข้าสู่ระบบด้วย LINE สำเร็จ');
        
        if (redirect) {
          this.router.navigateByUrl(decodeURIComponent(redirect));
        } else {
          this.router.navigate(['/admin']);
        }
      },
      error: (error) => {
        console.error('LINE login error:', error);
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.message || 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่');
      }
    });
  }
}
