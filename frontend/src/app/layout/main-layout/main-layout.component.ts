import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ToastContainerComponent } from '@shared/components/toast-container/toast-container.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastContainerComponent],
  template: `
    <!-- Mobile Overlay -->
    @if (sidebarOpen()) {
      <div class="sidebar-overlay" (click)="toggleSidebar()"></div>
    }

    <div class="layout-wrapper">
      <!-- Sidebar -->
      <aside class="sidebar" [class.open]="sidebarOpen()">
        <div class="sidebar-header">
          <div class="logo">
            <div class="logo-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="logo-text">
              <span class="logo-title">Ticket System</span>
              <span class="logo-subtitle">ระบบแจ้งปัญหา</span>
            </div>
          </div>
          <button class="sidebar-close hide-desktop" (click)="toggleSidebar()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        
        <nav class="sidebar-nav">
          <div class="nav-section">
            <span class="nav-section-title">เมนูหลัก</span>
            <a 
              class="nav-item" 
              routerLink="/admin/tickets" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-list-task"></i>
              <span>รายการ Ticket</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/categories" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-tags"></i>
              <span>ประเภทปัญหา</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/departments" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-building"></i>
              <span>แผนก / ฝ่าย</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/users" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-people"></i>
              <span>ผู้ใช้งาน</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/reports" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-bar-chart-line"></i>
              <span>รายงาน</span>
            </a>
          </div>
          
          <div class="nav-section">
            <span class="nav-section-title">อื่นๆ</span>
            <a 
              class="nav-item" 
              routerLink="/dashboard"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-display"></i>
              <span>Dashboard TV</span>
            </a>
          </div>
        </nav>
        
        <!-- User info at bottom -->
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">
              <i class="bi bi-person-circle"></i>
            </div>
            <div class="user-details">
              <span class="user-name">{{ authService.currentUser()?.displayName }}</span>
              <span class="user-role">{{ getRoleName(authService.currentUser()?.role || '') }}</span>
            </div>
            <button class="logout-btn" (click)="logout()" title="ออกจากระบบ">
              <i class="bi bi-box-arrow-right"></i>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <!-- Mobile Header -->
        <header class="mobile-header hide-desktop">
          <button class="menu-toggle" (click)="toggleSidebar()">
            <i class="bi bi-list"></i>
          </button>
          <span class="mobile-title">Ticket System</span>
          <div class="mobile-user" (click)="logout()">
            <i class="bi bi-box-arrow-right"></i>
          </div>
        </header>
        
        <div class="content-wrapper">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>

    <!-- Toast Notifications -->
    <app-toast-container></app-toast-container>
  `,
  styles: [`
    .layout-wrapper {
      display: flex;
      min-height: 100vh;
    }

    /* Sidebar Styles */
    .sidebar {
      position: fixed;
      top: 0;
      left: 0;
      width: var(--sidebar-width);
      height: 100vh;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      color: #fff;
      display: flex;
      flex-direction: column;
      z-index: 1000;
      transition: transform 0.3s ease;
    }

    .sidebar-header {
      padding: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-icon {
      width: 45px;
      height: 45px;
      background: linear-gradient(135deg, var(--primary-color), var(--info-color));
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
    }

    .logo-title {
      font-weight: 600;
      font-size: 1.1rem;
    }

    .logo-subtitle {
      font-size: 0.75rem;
      opacity: 0.7;
    }

    .sidebar-close {
      background: none;
      border: none;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
      padding: 0.5rem;
    }

    .sidebar-nav {
      flex: 1;
      padding: 1rem 0;
      overflow-y: auto;
    }

    .nav-section {
      margin-bottom: 1.5rem;
    }

    .nav-section-title {
      display: block;
      padding: 0.5rem 1.5rem;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: rgba(255,255,255,0.4);
      font-weight: 500;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1.5rem;
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      transition: all 0.2s ease;
      border-left: 3px solid transparent;
    }

    .nav-item:hover {
      background: rgba(255,255,255,0.05);
      color: #fff;
    }

    .nav-item.active {
      background: rgba(79, 70, 229, 0.2);
      color: #fff;
      border-left-color: var(--primary-color);
    }

    .nav-item i {
      font-size: 1.1rem;
      width: 24px;
      text-align: center;
    }

    .sidebar-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid rgba(255,255,255,0.1);
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
    }

    .user-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .user-name {
      font-size: 0.9rem;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      font-size: 0.75rem;
      color: rgba(255,255,255,0.5);
    }

    .logout-btn {
      background: rgba(239, 68, 68, 0.2);
      border: none;
      color: #f87171;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.3);
      color: #fca5a5;
    }

    /* Main Content */
    .main-content {
      flex: 1;
      margin-left: var(--sidebar-width);
      min-height: 100vh;
      background: var(--light-color);
    }

    .content-wrapper {
      padding: 1.5rem;
    }

    /* Mobile Header */
    .mobile-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.25rem;
      background: #fff;
      border-bottom: 1px solid var(--border-color);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .menu-toggle {
      background: none;
      border: none;
      font-size: 1.5rem;
      color: var(--dark-color);
      cursor: pointer;
      padding: 0.25rem;
    }

    .mobile-title {
      font-weight: 600;
      font-size: 1.1rem;
    }

    .mobile-user {
      font-size: 1.25rem;
      color: var(--secondary-color);
      cursor: pointer;
    }

    /* Sidebar Overlay */
    .sidebar-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      z-index: 999;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar {
        transform: translateX(-100%);
      }

      .sidebar.open {
        transform: translateX(0);
      }

      .main-content {
        margin-left: 0;
      }

      .content-wrapper {
        padding: 1rem;
      }
    }

    @media (min-width: 769px) {
      .hide-desktop {
        display: none !important;
      }
    }
  `]
})
export class MainLayoutComponent {
  protected readonly authService = inject(AuthService);
  sidebarOpen = signal(false);

  toggleSidebar(): void {
    this.sidebarOpen.update(open => !open);
  }

  closeSidebarOnMobile(): void {
    if (window.innerWidth <= 768) {
      this.sidebarOpen.set(false);
    }
  }

  logout(): void {
    this.authService.logout();
  }

  getRoleName(role: string): string {
    const map: Record<string, string> = {
      'admin': 'ผู้ดูแลระบบ',
      'manager': 'หัวหน้า/ผู้จัดการ',
      'technician': 'ช่างเทคนิค',
      'user': 'ผู้ใช้งาน'
    };
    return map[role] || role;
  }
}
