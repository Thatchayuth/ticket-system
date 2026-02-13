import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User } from '../services/ticket.service';
import { DepartmentService, Department } from '../services/department.service';
import { NotificationService } from '@core/services/notification.service';
import { SocketService } from '@core/services/socket.service';
import { SoundService } from '@core/services/sound.service';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [FormsModule, LoadingSpinnerComponent],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-people-fill"></i>
          </div>
          <div>
            <h1>ผู้ใช้งาน</h1>
            <p>จัดการบัญชีผู้ใช้งานในระบบ</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-person-plus"></i>
          <span>เพิ่มผู้ใช้</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-person-plus me-2"></i>
              เพิ่มผู้ใช้ใหม่
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group">
                <label>ชื่อ-นามสกุล</label>
                <input 
                  type="text" 
                  [(ngModel)]="newUser.displayName"
                  placeholder="ชื่อที่แสดง"
                >
              </div>
              <div class="form-group">
                <label>อีเมล</label>
                <input 
                  type="email" 
                  [(ngModel)]="newUser.email"
                  placeholder="email@example.com"
                >
              </div>
              <div class="form-group">
                <label>รหัสผ่าน</label>
                <input 
                  type="password" 
                  [(ngModel)]="newUser.password"
                  placeholder="••••••••"
                >
              </div>
              <div class="form-group">
                <label>บทบาท</label>
                <select [(ngModel)]="newUser.role">
                  <option value="admin">ผู้ดูแลระบบ</option>
                  <option value="manager">หัวหน้า/ผู้จัดการ</option>
                  <option value="technician">ช่างเทคนิค</option>
                  <option value="user">ผู้ใช้งาน</option>
                </select>
              </div>
              <div class="form-group">
                <label>แผนก</label>
                <select [(ngModel)]="newUser.departmentId">
                  <option [ngValue]="undefined">-- ไม่ระบุ --</option>
                  @for (dept of departments(); track dept.id) {
                    <option [ngValue]="dept.id">{{ dept.name }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addUser()" [disabled]="isSaving()">
                @if (isSaving()) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                <i class="bi bi-check-lg me-1"></i>
                บันทึก
              </button>
              <button class="btn-cancel" (click)="cancelAdd()">
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      }

      <!-- Edit Modal -->
      @if (showEditModal()) {
        <div class="modal-overlay" (click)="closeEditModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>
                <i class="bi bi-pencil-square me-2"></i>
                แก้ไขข้อมูลผู้ใช้
              </h3>
              <button class="btn-close-form" (click)="closeEditModal()">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label>ชื่อ-นามสกุล</label>
                <input 
                  type="text" 
                  [(ngModel)]="editingUser.displayName"
                  placeholder="ชื่อที่แสดง"
                >
              </div>
              <div class="form-group">
                <label>อีเมล</label>
                <input 
                  type="email" 
                  [(ngModel)]="editingUser.email"
                  placeholder="email@example.com"
                >
              </div>
              <div class="form-group">
                <label>รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)</label>
                <input 
                  type="password" 
                  [(ngModel)]="editingUser.password"
                  placeholder="••••••••"
                >
              </div>
              <div class="form-group">
                <label>บทบาท</label>
                <select [(ngModel)]="editingUser.role">
                  <option value="admin">ผู้ดูแลระบบ</option>
                  <option value="manager">หัวหน้า/ผู้จัดการ</option>
                  <option value="technician">ช่างเทคนิค</option>
                  <option value="user">ผู้ใช้งาน</option>
                </select>
              </div>
              <div class="form-group">
                <label>แผนก</label>
                <select [(ngModel)]="editingUser.departmentId">
                  <option [ngValue]="undefined">-- ไม่ระบุ --</option>
                  @for (dept of departments(); track dept.id) {
                    <option [ngValue]="dept.id">{{ dept.name }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label>สถานะ</label>
                <div class="toggle-container">
                  <label class="toggle">
                    <input type="checkbox" [(ngModel)]="editingUser.isActive">
                    <span class="toggle-slider"></span>
                  </label>
                  <span class="toggle-label">{{ editingUser.isActive ? 'เปิดใช้งาน' : 'ปิดใช้งาน' }}</span>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-save" (click)="saveEditUser()" [disabled]="isSaving()">
                @if (isSaving()) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                <i class="bi bi-check-lg me-1"></i>
                บันทึก
              </button>
              <button class="btn-cancel" (click)="closeEditModal()">
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      }

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Desktop Table -->
        <div class="data-table hide-mobile">
          <table>
            <thead>
              <tr>
                <th style="width: 60px;">ID</th>
                <th>ชื่อ-นามสกุล</th>
                <th>อีเมล</th>
                <th style="width: 120px;">แผนก</th>
                <th style="width: 140px;">บทบาท</th>
                <th style="width: 120px;">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              @for (user of users(); track user.id) {
                <tr>
                  <td>
                    <span class="user-id">{{ user.id }}</span>
                  </td>
                  <td>
                    <div class="user-info">
                      <div class="user-avatar">
                        <i class="bi bi-person-circle"></i>
                      </div>
                      <span class="user-name">{{ user.displayName }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="user-email">{{ user.email }}</span>
                  </td>
                  <td>
                    <span class="dept-name">{{ user.department?.name || '-' }}</span>
                  </td>
                  <td>
                    <span class="role-badge" [attr.data-role]="user.role">
                      {{ getRoleName(user.role) }}
                    </span>
                  </td>
                  <td>
                    <div class="action-buttons">
                      <button class="btn-edit" (click)="editUser(user)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn-delete" (click)="deleteUser(user.id)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="empty-state">
                    <i class="bi bi-people"></i>
                    <p>ยังไม่มีผู้ใช้งาน</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="mobile-cards hide-desktop">
          @for (user of users(); track user.id) {
            <div class="user-card">
              <div class="user-card-header">
                <div class="user-avatar-lg">
                  <i class="bi bi-person-circle"></i>
                </div>
                <div class="user-card-info">
                  <h4>{{ user.displayName }}</h4>
                  <span class="user-email">{{ user.email }}</span>
                </div>
                <span class="role-badge" [attr.data-role]="user.role">
                  {{ getRoleName(user.role) }}
                </span>
              </div>
              <div class="user-card-actions">
                <button class="btn-edit" (click)="editUser(user)">
                  <i class="bi bi-pencil me-1"></i>
                  แก้ไข
                </button>
                <button class="btn-delete" (click)="deleteUser(user.id)">
                  <i class="bi bi-trash me-1"></i>
                  ลบ
                </button>
              </div>
            </div>
          } @empty {
            <div class="empty-state-card">
              <i class="bi bi-people"></i>
              <p>ยังไม่มีผู้ใช้งาน</p>
            </div>
          }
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
      background: linear-gradient(135deg, #10b981, #059669);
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

    .btn-add {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff;
      border: none;
      border-radius: 10px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-add:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
    }

    /* Form Card */
    .form-card {
      background: #fff;
      border-radius: 12px;
      margin-bottom: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .form-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.25rem;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }

    .form-card-header h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
    }

    .btn-close-form {
      width: 32px;
      height: 32px;
      border: none;
      background: none;
      color: #64748b;
      cursor: pointer;
      border-radius: 6px;
    }

    .btn-close-form:hover {
      background: #e2e8f0;
    }

    .form-card-body {
      padding: 1.25rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      font-size: 0.8rem;
      color: #64748b;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    .form-group input,
    .form-group select {
      width: 100%;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .form-actions {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
    }

    .btn-save {
      display: flex;
      align-items: center;
      padding: 0.625rem 1.25rem;
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
    }

    .btn-save:disabled {
      opacity: 0.7;
    }

    .btn-cancel {
      padding: 0.625rem 1.25rem;
      background: #f1f5f9;
      color: #64748b;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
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

    .user-id {
      font-weight: 500;
      color: #94a3b8;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      background: #f1f5f9;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      font-size: 1.25rem;
    }

    .user-name {
      font-weight: 500;
      color: #1e293b;
    }

    .user-email {
      color: #64748b;
      font-size: 0.9rem;
    }

    .role-badge {
      display: inline-block;
      padding: 0.35rem 0.75rem;
      border-radius: 50px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .role-badge[data-role="admin"] {
      background: rgba(239, 68, 68, 0.1);
      color: #dc2626;
    }

    .role-badge[data-role="technician"] {
      background: rgba(79, 70, 229, 0.1);
      color: #4f46e5;
    }

    .role-badge[data-role="manager"] {
      background: rgba(245, 158, 11, 0.1);
      color: #d97706;
    }

    .role-badge[data-role="user"] {
      background: rgba(100, 116, 139, 0.1);
      color: #64748b;
    }

    .dept-name {
      font-size: 0.85rem;
      color: #475569;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .btn-edit,
    .btn-delete {
      width: 36px;
      height: 36px;
      border: 1px solid #e2e8f0;
      background: #fff;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-edit {
      color: #4f46e5;
    }

    .btn-edit:hover {
      background: #4f46e5;
      color: #fff;
      border-color: #4f46e5;
    }

    .btn-delete {
      color: #ef4444;
    }

    .btn-delete:hover {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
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

    .user-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .user-card-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .user-avatar-lg {
      width: 48px;
      height: 48px;
      background: #f1f5f9;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      font-size: 1.75rem;
    }

    .user-card-info {
      flex: 1;
    }

    .user-card-info h4 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
    }

    .user-card-actions {
      display: flex;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid #f1f5f9;
    }

    .user-card-actions .btn-edit,
    .user-card-actions .btn-delete {
      flex: 1;
      width: auto;
      height: auto;
      padding: 0.5rem 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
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

    /* Modal Styles */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: #fff;
      border-radius: 16px;
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
    }

    .modal-header h3 {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 600;
      color: #1e293b;
    }

    .modal-body {
      padding: 1.5rem;
    }

    .modal-body .form-group {
      margin-bottom: 1.25rem;
    }

    .modal-body .form-group:last-child {
      margin-bottom: 0;
    }

    .modal-footer {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
      padding: 1.25rem 1.5rem;
      border-top: 1px solid #e2e8f0;
      background: #f8fafc;
    }

    /* Toggle Switch */
    .toggle-container {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .toggle {
      position: relative;
      display: inline-block;
      width: 50px;
      height: 26px;
    }

    .toggle input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .toggle-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #cbd5e1;
      transition: 0.3s;
      border-radius: 26px;
    }

    .toggle-slider:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.3s;
      border-radius: 50%;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .toggle input:checked + .toggle-slider {
      background-color: #10b981;
    }

    .toggle input:checked + .toggle-slider:before {
      transform: translateX(24px);
    }

    .toggle-label {
      font-size: 0.9rem;
      color: #64748b;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .form-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .page-container {
        padding: 1rem;
      }

      .hide-mobile {
        display: none !important;
      }

      .form-grid {
        grid-template-columns: 1fr;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn-add span {
        display: none;
      }
    }

    @media (min-width: 769px) {
      .hide-desktop {
        display: none !important;
      }
    }
  `]
})
export class UserListComponent implements OnInit, OnDestroy {
  private readonly userService = inject(UserService);
  private readonly departmentService = inject(DepartmentService);
  private readonly notificationService = inject(NotificationService);
  private readonly socketService = inject(SocketService);
  private readonly soundService = inject(SoundService);

  users = signal<User[]>([]);
  departments = signal<Department[]>([]);
  isLoading = signal(true);
  isSaving = signal(false);

  showAddForm = false;
  newUser: { displayName: string; email: string; password: string; role: string; departmentId?: number } = { displayName: '', email: '', password: '', role: 'technician' };

  // Edit modal
  showEditModal = signal(false);
  editingUser: { id: number; displayName: string; email: string; password: string; role: string; isActive: boolean; departmentId?: number } = {
    id: 0, displayName: '', email: '', password: '', role: 'user', isActive: true
  };

  ngOnInit(): void {
    this.loadUsers();
    this.loadDepartments();
    this.setupSocketListeners();
  }

  ngOnDestroy(): void {
    this.socketService.off('user:created');
    this.socketService.off('user:updated');
  }

  private setupSocketListeners(): void {
    this.socketService.on<User>('user:created', (user) => {
      // ตรวจสอบว่ายังไม่มี user นี้ในรายการ
      const exists = this.users().some(u => u.id === user.id);
      if (!exists) {
        this.users.update(users => [user, ...users]);
        this.notificationService.success(`ผู้ใช้ใหม่จาก LINE: ${user.displayName}`);
        this.soundService.playNotification();
      }
    });

    this.socketService.on<User>('user:updated', (user) => {
      this.users.update(users =>
        users.map(u => u.id === user.id ? { ...u, ...user } : u)
      );
    });
  }

  loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (depts) => this.departments.set(depts)
    });
  }

  loadUsers(): void {
    this.isLoading.set(true);
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error('ไม่สามารถโหลดข้อมูลได้');
      }
    });
  }

  addUser(): void {
    if (!this.newUser.displayName || !this.newUser.email || !this.newUser.password) {
      this.notificationService.warning('กรุณากรอกข้อมูลให้ครบ');
      return;
    }

    this.isSaving.set(true);
    this.userService.createUser(this.newUser).subscribe({
      next: (user) => {
        this.users.update(users => [...users, user]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success('เพิ่มผู้ใช้สำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถเพิ่มผู้ใช้ได้');
      }
    });
  }

  cancelAdd(): void {
    this.showAddForm = false;
    this.newUser = { displayName: '', email: '', password: '', role: 'technician' };
  }


  editUser(user: User): void {
    this.editingUser = {
      id: user.id,
      displayName: user.displayName,
      email: user.email || '',
      password: '',
      role: user.role,
      isActive: user.isActive !== false,
      departmentId: user.departmentId || undefined
    };
    this.showEditModal.set(true);
  }

  closeEditModal(): void {
    this.showEditModal.set(false);
    this.editingUser = { id: 0, displayName: '', email: '', password: '', role: 'user', isActive: true };
  }


  saveEditUser(): void {
    if (!this.editingUser.displayName) {
      this.notificationService.warning('กรุณากรอกชื่อ-นามสกุล');
      return;
    }

    this.isSaving.set(true);
    const updateData: any = {
      displayName: this.editingUser.displayName,
      email: this.editingUser.email,
      role: this.editingUser.role,
      isActive: this.editingUser.isActive,
      departmentId: this.editingUser.departmentId || null
    };

    if (this.editingUser.password) {
      updateData.password = this.editingUser.password;
    }

    this.userService.updateUser(this.editingUser.id, updateData).subscribe({
      next: (updatedUser) => {
        this.users.update(users => users.map(u => u.id === updatedUser.id ? updatedUser : u));
        this.closeEditModal();
        this.isSaving.set(false);
        this.notificationService.success('แก้ไขผู้ใช้สำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถแก้ไขผู้ใช้ได้');
      }
    });
  }

  deleteUser(id: number): void {
    if (!confirm('ยืนยันการลบผู้ใช้นี้?')) return;

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.users.update(users => users.filter(u => u.id !== id));
        this.notificationService.success('ลบผู้ใช้สำเร็จ');
      },
      error: () => {
        this.notificationService.error('ไม่สามารถลบผู้ใช้ได้');
      }
    });
  }

  getRoleClass(role: string): string {
    const classMap: Record<string, string> = {
      'admin': 'bg-danger',
      'technician': 'bg-primary',
      'user': 'bg-secondary'
    };
    return classMap[role] || 'bg-secondary';
  }

  getRoleName(role: string): string {
    const nameMap: Record<string, string> = {
      'admin': 'ผู้ดูแลระบบ',
      'manager': 'หัวหน้า/ผู้จัดการ',
      'technician': 'ช่างเทคนิค',
      'user': 'ผู้ใช้งาน'
    };
    return nameMap[role] || role;
  }
}
