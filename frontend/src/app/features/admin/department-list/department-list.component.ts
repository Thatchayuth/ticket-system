import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../services/department.service';
import { NotificationService } from '@core/services/notification.service';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [FormsModule, LoadingSpinnerComponent],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-building"></i>
          </div>
          <div>
            <h1>แผนก / ฝ่าย</h1>
            <p>จัดการแผนกและฝ่ายในองค์กร</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-plus-lg"></i>
          <span>เพิ่มแผนก</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-plus-circle me-2"></i>
              เพิ่มแผนกใหม่
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group">
                <label>รหัสแผนก</label>
                <input 
                  type="text" 
                  [(ngModel)]="newDepartment.code"
                  placeholder="เช่น IT, HR, PROD"
                  maxlength="20"
                >
              </div>
              <div class="form-group form-group-lg">
                <label>ชื่อแผนก</label>
                <input 
                  type="text" 
                  [(ngModel)]="newDepartment.name"
                  placeholder="เช่น แผนกไอที, แผนกทรัพยากรบุคคล"
                >
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addDepartment()" [disabled]="isSaving()">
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

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Department Grid -->
        <div class="dept-grid">
          @for (dept of departments(); track dept.id) {
            <div class="dept-card">
              @if (editingId === dept.id) {
                <!-- Edit Mode -->
                <div class="edit-form">
                  <div class="form-group">
                    <label>รหัส</label>
                    <input type="text" [(ngModel)]="editingDepartment.code" maxlength="20">
                  </div>
                  <div class="form-group">
                    <label>ชื่อ</label>
                    <input type="text" [(ngModel)]="editingDepartment.name">
                  </div>
                  <div class="form-group">
                    <label>สถานะ</label>
                    <div class="toggle-container">
                      <label class="toggle">
                        <input type="checkbox" [(ngModel)]="editingDepartment.isActive">
                        <span class="toggle-slider"></span>
                      </label>
                      <span class="toggle-label">{{ editingDepartment.isActive ? 'เปิด' : 'ปิด' }}</span>
                    </div>
                  </div>
                  <div class="edit-actions">
                    <button class="btn-save-sm" (click)="saveEdit()">
                      <i class="bi bi-check"></i>
                    </button>
                    <button class="btn-cancel-sm" (click)="cancelEdit()">
                      <i class="bi bi-x"></i>
                    </button>
                  </div>
                </div>
              } @else {
                <!-- View Mode -->
                <div class="dept-icon" [class.inactive]="!dept.isActive">
                  <i class="bi bi-building"></i>
                </div>
                <div class="dept-info">
                  <h4>{{ dept.name }}</h4>
                  <div class="dept-meta">
                    <span class="dept-code">{{ dept.code }}</span>
                    @if (!dept.isActive) {
                      <span class="inactive-badge">ปิดใช้งาน</span>
                    }
                  </div>
                  @if (dept._count) {
                    <div class="dept-stats">
                      <span><i class="bi bi-people me-1"></i>{{ dept._count.users }} คน</span>
                      <span><i class="bi bi-ticket-detailed me-1"></i>{{ dept._count.tickets }} ticket</span>
                    </div>
                  }
                </div>
                <div class="dept-actions">
                  <button class="btn-edit" (click)="startEdit(dept)">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-delete" (click)="deleteDepartment(dept.id)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state">
              <i class="bi bi-building"></i>
              <p>ยังไม่มีข้อมูลแผนก</p>
              <button class="btn-add-sm" (click)="showAddForm = true">
                <i class="bi bi-plus-lg me-1"></i>
                เพิ่มแผนกแรก
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .page-container { padding: 1.5rem; }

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
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.5rem;
    }

    .page-title h1 { font-size: 1.5rem; font-weight: 600; margin: 0; color: #1e293b; }
    .page-title p { margin: 0; color: #64748b; font-size: 0.9rem; }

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
    .btn-add:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(79,70,229,0.3); }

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
    .form-card-header h3 { margin: 0; font-size: 1rem; font-weight: 500; }
    .btn-close-form {
      width: 32px; height: 32px;
      border: none; background: none;
      color: #64748b; cursor: pointer; border-radius: 6px;
    }
    .btn-close-form:hover { background: #e2e8f0; }
    .form-card-body { padding: 1.25rem; }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .form-group label {
      display: block; font-size: 0.8rem; color: #64748b;
      margin-bottom: 0.5rem; font-weight: 500;
    }
    .form-group input, .form-group select {
      width: 100%;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }
    .form-actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
    .btn-save {
      display: flex; align-items: center;
      padding: 0.625rem 1.25rem;
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff; border: none; border-radius: 8px;
      font-family: 'Kanit', sans-serif; cursor: pointer;
    }
    .btn-save:disabled { opacity: 0.7; }
    .btn-cancel {
      padding: 0.625rem 1.25rem;
      background: #f1f5f9; color: #64748b;
      border: none; border-radius: 8px;
      font-family: 'Kanit', sans-serif; cursor: pointer;
    }

    /* Department Grid */
    .dept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1rem;
    }

    .dept-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      transition: all 0.2s;
    }
    .dept-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

    .dept-icon {
      width: 50px; height: 50px;
      border-radius: 12px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 1.5rem; flex-shrink: 0;
    }
    .dept-icon.inactive {
      background: linear-gradient(135deg, #94a3b8, #64748b);
    }

    .dept-info { flex: 1; }
    .dept-info h4 { margin: 0; font-size: 1rem; font-weight: 500; color: #1e293b; }
    .dept-meta { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem; }
    .dept-code {
      font-size: 0.8rem; color: #4f46e5;
      background: rgba(79,70,229,0.1);
      padding: 0.125rem 0.5rem; border-radius: 4px;
      font-family: monospace;
    }
    .inactive-badge {
      font-size: 0.7rem; color: #ef4444;
      background: rgba(239,68,68,0.1);
      padding: 0.125rem 0.5rem; border-radius: 4px;
    }
    .dept-stats {
      display: flex; gap: 1rem; margin-top: 0.5rem;
      font-size: 0.8rem; color: #64748b;
    }

    .dept-actions { display: flex; gap: 0.5rem; }
    .btn-edit, .btn-delete {
      width: 36px; height: 36px;
      border: 1px solid #e2e8f0; background: #fff;
      border-radius: 8px; cursor: pointer; transition: all 0.2s;
    }
    .btn-edit { color: #4f46e5; }
    .btn-edit:hover { background: #4f46e5; color: #fff; border-color: #4f46e5; }
    .btn-delete { color: #ef4444; }
    .btn-delete:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

    /* Edit Form inside card */
    .edit-form { display: flex; flex-wrap: wrap; gap: 0.75rem; width: 100%; }
    .edit-form .form-group { flex: 1; min-width: 100px; }
    .edit-form .form-group label { font-size: 0.7rem; margin-bottom: 0.25rem; }
    .edit-form .form-group input { padding: 0.5rem 0.75rem; font-size: 0.9rem; }
    .edit-actions { display: flex; gap: 0.5rem; align-items: flex-end; }
    .btn-save-sm, .btn-cancel-sm {
      width: 36px; height: 36px;
      border: none; border-radius: 8px; cursor: pointer;
    }
    .btn-save-sm { background: #10b981; color: #fff; }
    .btn-cancel-sm { background: #f1f5f9; color: #64748b; }

    /* Toggle */
    .toggle-container { display: flex; align-items: center; gap: 0.5rem; }
    .toggle { position: relative; display: inline-block; width: 44px; height: 24px; }
    .toggle input { opacity: 0; width: 0; height: 0; }
    .toggle-slider {
      position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
      background-color: #cbd5e1; transition: 0.3s; border-radius: 24px;
    }
    .toggle-slider:before {
      position: absolute; content: ""; height: 18px; width: 18px;
      left: 3px; bottom: 3px; background-color: white;
      transition: 0.3s; border-radius: 50%;
    }
    .toggle input:checked + .toggle-slider { background-color: #10b981; }
    .toggle input:checked + .toggle-slider:before { transform: translateX(20px); }
    .toggle-label { font-size: 0.8rem; color: #64748b; }

    /* Empty State */
    .empty-state {
      grid-column: 1 / -1;
      background: #fff; border-radius: 12px;
      padding: 3rem; text-align: center; color: #94a3b8;
    }
    .empty-state i { font-size: 3rem; margin-bottom: 1rem; }
    .btn-add-sm {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff; border: none; border-radius: 8px;
      font-family: 'Kanit', sans-serif; cursor: pointer;
    }

    @media (max-width: 768px) {
      .page-container { padding: 1rem; }
      .form-grid { grid-template-columns: 1fr; }
      .btn-add span { display: none; }
      .dept-grid { grid-template-columns: 1fr; }
      .edit-form { flex-direction: column; }
      .edit-form .form-group { min-width: 100%; }
    }
  `]
})
export class DepartmentListComponent implements OnInit {
  private readonly departmentService = inject(DepartmentService);
  private readonly notificationService = inject(NotificationService);

  departments = signal<Department[]>([]);
  isLoading = signal(true);
  isSaving = signal(false);

  showAddForm = false;
  newDepartment = { code: '', name: '' };

  editingId: number | null = null;
  editingDepartment = { code: '', name: '', isActive: true };

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.isLoading.set(true);
    this.departmentService.getAll(true).subscribe({
      next: (departments) => {
        this.departments.set(departments);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error('ไม่สามารถโหลดข้อมูลได้');
      }
    });
  }

  addDepartment(): void {
    if (!this.newDepartment.code.trim() || !this.newDepartment.name.trim()) {
      this.notificationService.warning('กรุณากรอกรหัสและชื่อแผนก');
      return;
    }

    this.isSaving.set(true);
    this.departmentService.create(this.newDepartment).subscribe({
      next: (dept) => {
        this.departments.update(list => [...list, dept]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success('เพิ่มแผนกสำเร็จ');
      },
      error: (err) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || 'ไม่สามารถเพิ่มแผนกได้');
      }
    });
  }

  cancelAdd(): void {
    this.showAddForm = false;
    this.newDepartment = { code: '', name: '' };
  }

  startEdit(dept: Department): void {
    this.editingId = dept.id;
    this.editingDepartment = { code: dept.code, name: dept.name, isActive: dept.isActive };
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editingDepartment = { code: '', name: '', isActive: true };
  }

  saveEdit(): void {
    if (!this.editingId) return;

    this.departmentService.update(this.editingId, this.editingDepartment).subscribe({
      next: (updated) => {
        this.departments.update(list =>
          list.map(d => d.id === this.editingId ? { ...d, ...updated } : d)
        );
        this.cancelEdit();
        this.notificationService.success('อัพเดตสำเร็จ');
      },
      error: (err) => {
        this.notificationService.error(err.error?.message || 'ไม่สามารถอัพเดตได้');
      }
    });
  }

  deleteDepartment(id: number): void {
    if (!confirm('ยืนยันการลบแผนกนี้?')) return;

    this.departmentService.delete(id).subscribe({
      next: () => {
        this.departments.update(list => list.filter(d => d.id !== id));
        this.notificationService.success('ลบแผนกสำเร็จ');
      },
      error: () => {
        this.notificationService.error('ไม่สามารถลบแผนกได้');
      }
    });
  }
}
