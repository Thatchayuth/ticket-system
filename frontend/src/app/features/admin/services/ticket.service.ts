import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';

export interface Department {
  id: number;
  code: string;
  name: string;
  isActive: boolean;
}

export interface WorkflowType {
  id: number;
  code: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface Ticket {
  id: number;
  ticketNo: string;
  lineUserId: string;
  userName: string;
  subject: string;
  description: string;
  status: 'new' | 'pending_approval' | 'approved' | 'in_progress' | 'done' | 'cancel';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  workflowCode: 'WO' | 'WR';
  workflowTypeId: number | null;
  categoryId: number | null;
  departmentId: number | null;
  assignedTo: number | null;
  approvalStatus: 'pending' | 'approved' | 'rejected' | null;
  approvedById: number | null;
  approvedAt: string | null;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  category?: Category;
  assignee?: User;
  approvedBy?: User;
  department?: Department;
  workflowType?: WorkflowType;
  approvalLogs?: ApprovalLog[];
  images?: TicketImage[];
  logs?: TicketLog[];
}

export interface Category {
  id: number;
  name: string;
  color: string;
  icon: string;
  workflowTypeId?: number;
  workflowType?: WorkflowType;
}

export interface User {
  id: number;
  displayName: string;
  email: string;
  role: string;
  isActive?: boolean;
  lineUserId?: string;
  departmentId?: number;
  department?: Department;
}

export interface TicketImage {
  id: number;
  imageUrl: string;
}

export interface TicketLog {
  id: number;
  action: string;
  previousValue: string | null;
  newValue: string | null;
  changedBy?: User;
  note: string | null;
  createdAt: string;
}

export interface ApprovalLog {
  id: number;
  action: string;
  manager: User;
  reason: string | null;
  createdAt: string;
}

export interface TicketListResponse {
  data: Ticket[];
  total: number;
  page: number;
  limit: number;
}

export interface TicketFilter {
  status?: string;
  workflowCode?: string;
  approvalStatus?: string;
  categoryId?: number;
  assignedTo?: number;
  departmentId?: number;
  search?: string;
  page?: number;
  limit?: number;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

interface TicketApiResponse {
  success: boolean;
  data: Ticket[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/tickets`;

  getTickets(filter?: TicketFilter): Observable<TicketListResponse> {
    let params = new HttpParams();
    
    if (filter) {
      if (filter.status) params = params.set('status', filter.status);
      if (filter.workflowCode) params = params.set('workflowCode', filter.workflowCode);
      if (filter.approvalStatus) params = params.set('approvalStatus', filter.approvalStatus);
      if (filter.categoryId) params = params.set('categoryId', filter.categoryId.toString());
      if (filter.assignedTo) params = params.set('assignedTo', filter.assignedTo.toString());
      if (filter.departmentId) params = params.set('departmentId', filter.departmentId.toString());
      if (filter.search) params = params.set('search', filter.search);
      if (filter.page) params = params.set('page', filter.page.toString());
      if (filter.limit) params = params.set('limit', filter.limit.toString());
    }

    return this.http.get<TicketApiResponse>(this.apiUrl, { params }).pipe(
      map(res => ({
        data: res.data,
        total: res.pagination?.total || 0,
        page: res.pagination?.page || 1,
        limit: res.pagination?.limit || 10
      }))
    );
  }

  getTicket(id: number): Observable<Ticket> {
    return this.http.get<ApiResponse<Ticket>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data || res as any)
    );
  }

  getStats(): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/stats`).pipe(
      map(res => res.data || res as any)
    );
  }

  getPendingApprovals(departmentId?: number): Observable<Ticket[]> {
    let params = new HttpParams();
    if (departmentId) params = params.set('departmentId', departmentId.toString());
    return this.http.get<ApiResponse<Ticket[]>>(`${this.apiUrl}/pending-approvals`, { params }).pipe(
      map(res => res.data || [])
    );
  }

  updateTicket(id: number, data: Partial<Ticket>): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}`, data).pipe(
      map(res => res.data || res as any)
    );
  }

  assignTicket(id: number, assignedTo: number): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}/assign`, { assignedTo }).pipe(
      map(res => res.data || res as any)
    );
  }

  updateStatus(id: number, status: string): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}/status`, { status }).pipe(
      map(res => res.data || res as any)
    );
  }

  approveTicket(id: number, note?: string): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}/approve`, { note }).pipe(
      map(res => res.data || res as any)
    );
  }

  rejectTicket(id: number, reason: string): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}/reject`, { reason }).pipe(
      map(res => res.data || res as any)
    );
  }

  changeWorkflow(id: number, workflowCode: 'WO' | 'WR'): Observable<Ticket> {
    return this.http.patch<ApiResponse<Ticket>>(`${this.apiUrl}/${id}/workflow`, { workflowCode }).pipe(
      map(res => res.data || res as any)
    );
  }

  cancelTicket(id: number): Observable<Ticket> {
    return this.updateStatus(id, 'cancel');
  }
}
