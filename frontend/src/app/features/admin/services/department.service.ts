import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';

export interface Department {
  id: number;
  code: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  _count?: {
    users: number;
    tickets: number;
  };
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/departments`;

  getAll(includeInactive = false): Observable<Department[]> {
    const params: Record<string, string> = includeInactive ? { includeInactive: 'true' } : {};
    return this.http.get<ApiResponse<Department[]>>(this.apiUrl, { params }).pipe(
      map(res => res.data || [])
    );
  }

  getOne(id: number): Observable<Department> {
    return this.http.get<ApiResponse<Department>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }

  create(data: Partial<Department>): Observable<Department> {
    return this.http.post<ApiResponse<Department>>(this.apiUrl, data).pipe(
      map(res => res.data)
    );
  }

  update(id: number, data: Partial<Department>): Observable<Department> {
    return this.http.patch<ApiResponse<Department>>(`${this.apiUrl}/${id}`, data).pipe(
      map(res => res.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
