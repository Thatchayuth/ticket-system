import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';

export interface WorkflowType {
  id: number;
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  _count?: {
    categories: number;
    tickets: number;
  };
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class WorkflowTypeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/workflow-types`;

  getAll(includeInactive = false): Observable<WorkflowType[]> {
    const params: Record<string, string> = includeInactive ? { includeInactive: 'true' } : {};
    return this.http.get<ApiResponse<WorkflowType[]>>(this.apiUrl, { params }).pipe(
      map(res => res.data || [])
    );
  }

  getOne(id: number): Observable<WorkflowType> {
    return this.http.get<ApiResponse<WorkflowType>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }

  getByCode(code: 'WO' | 'WR'): Observable<WorkflowType> {
    return this.http.get<ApiResponse<WorkflowType>>(`${this.apiUrl}/code/${code}`).pipe(
      map(res => res.data)
    );
  }

  create(data: Partial<WorkflowType>): Observable<WorkflowType> {
    return this.http.post<ApiResponse<WorkflowType>>(this.apiUrl, data).pipe(
      map(res => res.data)
    );
  }

  update(id: number, data: Partial<WorkflowType>): Observable<WorkflowType> {
    return this.http.patch<ApiResponse<WorkflowType>>(`${this.apiUrl}/${id}`, data).pipe(
      map(res => res.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
