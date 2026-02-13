import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../services/category.service';
import { Category } from '../services/ticket.service';
import { WorkflowTypeService, WorkflowType } from '../services/workflow-type.service';
import { NotificationService } from '@core/services/notification.service';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [FormsModule, LoadingSpinnerComponent],
  template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-tags-fill"></i>
          </div>
          <div>
            <h1>ประเภทปัญหา</h1>
            <p>จัดการประเภทและหมวดหมู่ของ Ticket</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-plus-lg"></i>
          <span>เพิ่มประเภท</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-plus-circle me-2"></i>
              เพิ่มประเภทใหม่
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group form-group-lg">
                <label>ชื่อประเภท</label>
                <input 
                  type="text" 
                  [(ngModel)]="newCategory.name"
                  placeholder="เช่น IT, เครื่องจักร, อาคาร"
                >
              </div>
              <div class="form-group">
                <label>สี</label>
                <div class="color-input">
                  <input 
                    type="color" 
                    [(ngModel)]="newCategory.color"
                  >
                  <span class="color-code">{{ newCategory.color }}</span>
                </div>
              </div>
              <div class="form-group">
                <label>Icon</label>
                <input 
                  type="text" 
                  [(ngModel)]="newCategory.icon"
                  placeholder="bi-pc-display"
                >
              </div>
              <div class="form-group">
                <label>ประเภท Workflow</label>
                <select [(ngModel)]="newCategory.workflowTypeId">
                  <option [ngValue]="undefined">-- ไม่ระบุ (WO) --</option>
                  @for (wf of workflowTypes(); track wf.id) {
                    <option [ngValue]="wf.id">{{ wf.code }} - {{ wf.name }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addCategory()" [disabled]="isSaving()">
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
        <!-- Category Grid -->
        <div class="category-grid">
          @for (category of categories(); track category.id) {
            <div class="category-card">
              @if (editingId === category.id) {
                <!-- Edit Mode -->
                <div class="edit-form">
                  <div class="form-group">
                    <label>ชื่อ</label>
                    <input 
                      type="text" 
                      [(ngModel)]="editingCategory.name"
                    >
                  </div>
                  <div class="form-group">
                    <label>สี</label>
                    <input 
                      type="color" 
                      [(ngModel)]="editingCategory.color"
                    >
                  </div>
                  <div class="form-group">
                    <label>Icon</label>
                    <input 
                      type="text" 
                      [(ngModel)]="editingCategory.icon"
                    >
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
                <div class="category-icon" [style.background-color]="category.color">
                  <i class="bi" [class]="category.icon"></i>
                </div>
                <div class="category-info">
                  <h4>{{ category.name }}</h4>
                  <div class="category-meta">
                    <span class="category-id">ID: {{ category.id }}</span>
                    @if (category.workflowType) {
                      <span class="workflow-badge" [attr.data-wf]="category.workflowType.code">
                        {{ category.workflowType.code }}
                      </span>
                    } @else {
                      <span class="workflow-badge" data-wf="WO">WO</span>
                    }
                  </div>
                </div>
                <div class="category-actions">
                  <button class="btn-edit" (click)="startEdit(category)">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-delete" (click)="deleteCategory(category.id)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state">
              <i class="bi bi-tags"></i>
              <p>ยังไม่มีประเภทปัญหา</p>
              <button class="btn-add-sm" (click)="showAddForm = true">
                <i class="bi bi-plus-lg me-1"></i>
                เพิ่มประเภทแรก
              </button>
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
      background: linear-gradient(135deg, #f59e0b, #d97706);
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
      grid-template-columns: 2fr 1fr 1fr;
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

    .form-group input {
      width: 100%;
      padding: 0.625rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
    }

    .color-input {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .color-input input[type="color"] {
      width: 50px;
      height: 40px;
      padding: 0;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      cursor: pointer;
    }

    .color-code {
      font-size: 0.85rem;
      color: #64748b;
      font-family: monospace;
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

    /* Category Grid */
    .category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .category-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      transition: all 0.2s;
    }

    .category-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .category-icon {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .category-info {
      flex: 1;
    }

    .category-info h4 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      color: #1e293b;
    }

    .category-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .category-id {
      font-size: 0.8rem;
      color: #94a3b8;
    }

    .workflow-badge {
      font-size: 0.7rem;
      padding: 0.125rem 0.5rem;
      border-radius: 4px;
      font-weight: 600;
    }

    .workflow-badge[data-wf="WO"] {
      background: rgba(79, 70, 229, 0.1);
      color: #4f46e5;
    }

    .workflow-badge[data-wf="WR"] {
      background: rgba(245, 158, 11, 0.1);
      color: #d97706;
    }

    .category-actions {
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

    /* Edit Form inside card */
    .edit-form {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      width: 100%;
    }

    .edit-form .form-group {
      flex: 1;
      min-width: 100px;
    }

    .edit-form .form-group label {
      font-size: 0.7rem;
      margin-bottom: 0.25rem;
    }

    .edit-form .form-group input {
      padding: 0.5rem 0.75rem;
      font-size: 0.9rem;
    }

    .edit-form input[type="color"] {
      width: 100%;
      height: 36px;
      padding: 0;
    }

    .edit-actions {
      display: flex;
      gap: 0.5rem;
      align-items: flex-end;
    }

    .btn-save-sm,
    .btn-cancel-sm {
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-save-sm {
      background: #10b981;
      color: #fff;
    }

    .btn-cancel-sm {
      background: #f1f5f9;
      color: #64748b;
    }

    /* Empty State */
    .empty-state {
      grid-column: 1 / -1;
      background: #fff;
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
      color: #94a3b8;
    }

    .empty-state i {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .btn-add-sm {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background: linear-gradient(135deg, #4f46e5, #818cf8);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-family: 'Kanit', sans-serif;
      cursor: pointer;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .page-container {
        padding: 1rem;
      }

      .form-grid {
        grid-template-columns: 1fr;
      }

      .btn-add span {
        display: none;
      }

      .category-grid {
        grid-template-columns: 1fr;
      }

      .edit-form {
        flex-direction: column;
      }

      .edit-form .form-group {
        min-width: 100%;
      }
    }
  `]
})
export class CategoryListComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly workflowTypeService = inject(WorkflowTypeService);
  private readonly notificationService = inject(NotificationService);

  workflowTypes = signal<WorkflowType[]>([]);

  categories = signal<Category[]>([]);
  isLoading = signal(true);
  isSaving = signal(false);

  showAddForm = false;
  newCategory: { name: string; color: string; icon: string; workflowTypeId?: number } = { name: '', color: '#0d6efd', icon: 'bi-tag' };

  editingId: number | null = null;
  editingCategory = { name: '', color: '', icon: '' };

  ngOnInit(): void {
    this.loadCategories();
    this.loadWorkflowTypes();
  }

  loadWorkflowTypes(): void {
    this.workflowTypeService.getAll().subscribe({
      next: (types) => this.workflowTypes.set(types)
    });
  }

  loadCategories(): void {
    this.isLoading.set(true);
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error('ไม่สามารถโหลดข้อมูลได้');
      }
    });
  }

  addCategory(): void {
    if (!this.newCategory.name.trim()) {
      this.notificationService.warning('กรุณากรอกชื่อประเภท');
      return;
    }

    this.isSaving.set(true);
    this.categoryService.createCategory(this.newCategory).subscribe({
      next: (category) => {
        this.categories.update(cats => [...cats, category]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success('เพิ่มประเภทสำเร็จ');
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error('ไม่สามารถเพิ่มประเภทได้');
      }
    });
  }

  cancelAdd(): void {
    this.showAddForm = false;
    this.newCategory = { name: '', color: '#0d6efd', icon: 'bi-tag' };
  }

  getWorkflowTypeName(cat: Category): string {
    if (cat.workflowType) return cat.workflowType.code;
    return 'WO';
  }

  startEdit(category: Category): void {
    this.editingId = category.id;
    this.editingCategory = { ...category };
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editingCategory = { name: '', color: '', icon: '' };
  }

  saveEdit(): void {
    if (!this.editingId) return;

    this.categoryService.updateCategory(this.editingId, this.editingCategory).subscribe({
      next: (updated) => {
        this.categories.update(cats => 
          cats.map(c => c.id === this.editingId ? updated : c)
        );
        this.cancelEdit();
        this.notificationService.success('อัพเดตสำเร็จ');
      },
      error: () => {
        this.notificationService.error('ไม่สามารถอัพเดตได้');
      }
    });
  }

  deleteCategory(id: number): void {
    if (!confirm('ยืนยันการลบประเภทนี้?')) return;

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.categories.update(cats => cats.filter(c => c.id !== id));
        this.notificationService.success('ลบประเภทสำเร็จ');
      },
      error: () => {
        this.notificationService.error('ไม่สามารถลบประเภทได้');
      }
    });
  }
}
