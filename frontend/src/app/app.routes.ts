import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'admin',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('@features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/line-callback',
    loadComponent: () => import('@features/auth/line-callback/line-callback.component').then(m => m.LineCallbackComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
      },
      {
        path: 'tickets',
        loadComponent: () => import('@features/admin/ticket-list/ticket-list.component').then(m => m.TicketListComponent)
      },
      {
        path: 'tickets/:id',
        loadComponent: () => import('@features/admin/ticket-detail/ticket-detail.component').then(m => m.TicketDetailComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('@features/admin/category-list/category-list.component').then(m => m.CategoryListComponent)
      },
      {
        path: 'departments',
        loadComponent: () => import('@features/admin/department-list/department-list.component').then(m => m.DepartmentListComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('@features/admin/user-list/user-list.component').then(m => m.UserListComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('@features/reports/report-summary/report-summary.component').then(m => m.ReportSummaryComponent)
      }
    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('@features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: '**',
    redirectTo: 'admin'
  }
];
