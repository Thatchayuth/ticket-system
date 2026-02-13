import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { Category } from './ticket.service';

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/categories`;

  getCategories(): Observable<Category[]> {
    return this.http.get<ApiResponse<Category[]>>(this.apiUrl).pipe(
      map(res => res.data || res as any)
    );
  }

  getCategory(id: number): Observable<Category> {
    return this.http.get<ApiResponse<Category>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data || res as any)
    );
  }

  createCategory(data: Partial<Category>): Observable<Category> {
    return this.http.post<ApiResponse<Category>>(this.apiUrl, data).pipe(
      map(res => res.data || res as any)
    );
  }

  updateCategory(id: number, data: Partial<Category>): Observable<Category> {
    return this.http.patch<ApiResponse<Category>>(`${this.apiUrl}/${id}`, data).pipe(
      map(res => res.data || res as any)
    );
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
