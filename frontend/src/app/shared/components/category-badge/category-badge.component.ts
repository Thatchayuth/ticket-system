import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-category-badge',
  standalone: true,
  imports: [NgClass],
  template: `
    <span class="badge" [ngClass]="categoryClass()">
      <i class="bi" [ngClass]="iconClass()"></i>
      {{ categoryName() }}
    </span>
  `,
  styles: [`
    .badge { font-size: 0.85em; }
    .badge i { margin-right: 4px; }
  `]
})
export class CategoryBadgeComponent {
  category = input.required<{ id: number; name: string; color?: string }>();

  categoryClass() {
    const name = this.category().name?.toLowerCase() || '';
    if (name.includes('it')) return 'bg-primary';
    if (name.includes('เครื่องจักร') || name.includes('machine')) return 'bg-warning text-dark';
    if (name.includes('อาคาร') || name.includes('building')) return 'bg-success';
    return 'bg-secondary';
  }

  iconClass() {
    const name = this.category().name?.toLowerCase() || '';
    if (name.includes('it')) return 'bi-pc-display';
    if (name.includes('เครื่องจักร') || name.includes('machine')) return 'bi-gear';
    if (name.includes('อาคาร') || name.includes('building')) return 'bi-building';
    return 'bi-tag';
  }

  categoryName() {
    return this.category().name || 'ไม่ระบุ';
  }
}
