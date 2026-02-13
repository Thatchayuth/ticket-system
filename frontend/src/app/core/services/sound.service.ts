import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private audioContext: AudioContext | null = null;
  private notificationSound: HTMLAudioElement | null = null;

  constructor() {
    this.initAudio();
  }

  private initAudio(): void {
    // Create audio element for notification sound
    this.notificationSound = new Audio();
    this.notificationSound.src = 'assets/sounds/notification.mp3';
    this.notificationSound.load();
  }

  playNotification(): void {
    if (this.notificationSound) {
      this.notificationSound.currentTime = 0;
      this.notificationSound.play().catch(err => {
        console.warn('Could not play notification sound:', err);
      });
    }
  }

  // Fallback beep using Web Audio API
  playBeep(frequency = 800, duration = 200): void {
    try {
      if (!this.audioContext) {
        this.audioContext = new AudioContext();
      }

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration / 1000);
    } catch (err) {
      console.warn('Could not play beep sound:', err);
    }
  }
}
