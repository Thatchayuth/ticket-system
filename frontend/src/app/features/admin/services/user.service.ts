import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { User } from './ticket.service';

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/users`;

  getUsers(): Observable<User[]> {
    return this.http.get<ApiResponse<User[]>>(this.apiUrl).pipe(
      map(res => res.data || res as any)
    );
  }

  getTechnicians(): Observable<User[]> {
    return this.http.get<ApiResponse<User[]>>(`${this.apiUrl}/technicians`).pipe(
      map(res => res.data || res as any)
    );
  }

  getUser(id: number): Observable<User> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data || res as any)
    );
  }

  createUser(data: Partial<User> & { password: string }): Observable<User> {
    return this.http.post<ApiResponse<User>>(this.apiUrl, data).pipe(
      map(res => res.data || res as any)
    );
  }

  updateUser(id: number, data: Partial<User>): Observable<User> {
    return this.http.patch<ApiResponse<User>>(`${this.apiUrl}/${id}`, data).pipe(
      map(res => res.data || res as any)
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
