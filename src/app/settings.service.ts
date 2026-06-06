import { Injectable, signal, effect } from '@angular/core';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface Notification {
  id: number;
  type: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  darkMode = signal<boolean>(this.getInitialDarkMode());
  notificationsEnabled = signal<boolean>(localStorage.getItem('notificationsEnabled') !== 'false');
  language = signal<string>(localStorage.getItem('language') || 'en');
  
  userProfile = signal<UserProfile>(this.getInitialProfile());
  notifications = signal<Notification[]>(this.getInitialNotifications());

  constructor() {
    // Automatically apply theme changes
    effect(() => {
      this.applyTheme(this.darkMode());
    });
  }

  private getInitialProfile(): UserProfile {
    const stored = localStorage.getItem('userProfile');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse user profile', e);
      }
    }
    return {
      name: 'Admin User',
      email: 'admin@medicare.com',
      role: 'Administrator',
      avatar: 'https://i.pravatar.cc/150?u=admin'
    };
  }

  private getInitialNotifications(): Notification[] {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse notifications', e);
      }
    }
    return [
      { id: 1, type: 'success', title: 'Stock Updated', message: 'Amoxicillin stock updated to 240 units.', time: '2 mins ago', read: false },
      { id: 2, type: 'warning', title: 'Out of Stock', message: 'Vitamin D3 is out of stock. Please reorder.', time: '15 mins ago', read: false },
      { id: 3, type: 'danger', title: 'Expiring Soon', message: '3 medicines are expiring within 30 days.', time: '1 hour ago', read: false },
      { id: 4, type: 'warning', title: 'Low Stock Alert', message: 'Amoxicillin 250mg has only 8 units left.', time: '3 hours ago', read: true },
      { id: 5, type: 'success', title: 'Bill Generated', message: 'Bill #RX-041 generated for Ravi Kumar — ₹58.24.', time: 'Yesterday', read: true },
      { id: 6, type: 'info', title: 'New Prescription', message: 'Prescription #RX-040 uploaded for Priya S.', time: 'Yesterday', read: true },
    ];
  }

  updateProfile(profile: Partial<UserProfile>) {
    const current = this.userProfile();
    const updated = { ...current, ...profile };
    this.userProfile.set(updated);
    localStorage.setItem('userProfile', JSON.stringify(updated));
  }

  markNotificationAsRead(id: number) {
    const updated = this.notifications().map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    this.notifications.set(updated);
    this.saveNotifications();
  }

  markAllNotificationsRead() {
    const updated = this.notifications().map(n => ({ ...n, read: true }));
    this.notifications.set(updated);
    this.saveNotifications();
  }

  deleteNotification(id: number) {
    const updated = this.notifications().filter(n => n.id !== id);
    this.notifications.set(updated);
    this.saveNotifications();
  }

  private saveNotifications() {
    localStorage.setItem('notifications', JSON.stringify(this.notifications()));
  }

  private getInitialDarkMode(): boolean {
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) {
      return stored === 'true';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  toggleTheme() {
    const newValue = !this.darkMode();
    this.darkMode.set(newValue);
    localStorage.setItem('darkMode', newValue.toString());
  }

  setTheme(isDark: boolean) {
    this.darkMode.set(isDark);
    localStorage.setItem('darkMode', isDark.toString());
  }

  private applyTheme(isDark: boolean) {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  toggleNotifications() {
    const newValue = !this.notificationsEnabled();
    this.notificationsEnabled.set(newValue);
    localStorage.setItem('notificationsEnabled', newValue.toString());
  }

  setLanguage(lang: string) {
    this.language.set(lang);
    localStorage.setItem('language', lang);
  }

  async backupData(): Promise<void> {
    // Mock backup process
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1500);
    });
  }

  async changePassword(current: string, newPass: string): Promise<void> {
    // Mock password change logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock validation: any current password works for this demo, 
        // but we'll simulate a failure if it's "wrong"
        if (current === 'password' || current === 'admin') {
          resolve();
        } else {
          reject(new Error('Incorrect current password. Try "admin" or "password".'));
        }
      }, 1000);
    });
  }
}
