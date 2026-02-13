import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of, map } from 'rxjs';
import { environment } from '@env/environment';

export interface User {
  id: number;
  displayName: string;
  email: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface LoginData {
  accessToken: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${environment.apiUrl}/auth`;

  // Signals for reactive state
  private readonly _currentUser = signal<User | null>(null);
  private readonly _isLoading = signal(false);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly isAuthenticated = computed(() => !!this._currentUser());

  constructor() {
    this.loadUserFromStorage();
  }

  login(credentials: LoginRequest): Observable<LoginData> {
    this._isLoading.set(true);
    return this.http.post<ApiResponse<LoginData>>(`${this.apiUrl}/login`, credentials).pipe(
      map(response => response.data),
      tap(data => {
        this.setToken(data.accessToken);
        this._currentUser.set(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        this._isLoading.set(false);
      }),
      catchError(error => {
        this._isLoading.set(false);
        throw error;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  setToken(token: string): void {
    localStorage.setItem('access_token', token);
  }

  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this._currentUser.set(user);
      } catch {
        this.logout();
      }
    }
  }

  refreshToken(): Observable<{ access_token: string }> {
    return this.http.post<{ access_token: string }>(`${this.apiUrl}/refresh`, {}).pipe(
      tap(response => this.setToken(response.access_token))
    );
  }

  loginWithLine(lineUserId: string, displayName?: string, pictureUrl?: string): Observable<LoginData> {
    this._isLoading.set(true);
    return this.http.post<ApiResponse<LoginData>>(`${this.apiUrl}/line-login`, {
      lineUserId,
      displayName,
      pictureUrl
    }).pipe(
      map(response => response.data),
      tap(data => {
        this.setToken(data.accessToken);
        this._currentUser.set(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        this._isLoading.set(false);
      }),
      catchError(error => {
        this._isLoading.set(false);
        throw error;
      })
    );
  }
}
