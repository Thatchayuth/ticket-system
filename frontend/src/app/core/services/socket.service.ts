import { Injectable, inject, signal, OnDestroy } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '@env/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class SocketService implements OnDestroy {
  private socket: Socket | null = null;
  private readonly authService = inject(AuthService);
  
  readonly connected = signal(false);
  readonly connectionError = signal<string | null>(null);

  connect(): void {
    if (this.socket?.connected) return;

    const token = this.authService.getToken();
    
    this.socket = io(`${environment.wsUrl}/events`, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
      this.connected.set(true);
      this.connectionError.set(null);
      
      // Authenticate and join dashboard room
      const user = this.authService.currentUser();
      if (user) {
        this.emit('auth', { userId: user.id, role: user.role });
        this.emit('join-dashboard', {});
      }
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
      this.connected.set(false);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      this.connectionError.set(error.message);
    });
  }

  on<T>(event: string, callback: (data: T) => void): void {
    this.socket?.on(event, callback);
  }

  off(event: string): void {
    this.socket?.off(event);
  }

  emit<T>(event: string, data?: T): void {
    this.socket?.emit(event, data);
  }

  joinRoom(room: string): void {
    this.emit('join', { room });
  }

  leaveRoom(room: string): void {
    this.emit('leave', { room });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected.set(false);
    }
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}
