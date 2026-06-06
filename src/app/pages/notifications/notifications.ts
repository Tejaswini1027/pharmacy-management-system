import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../../settings.service';
import { TranslatePipe } from '../../translate.pipe';

interface Notification {
  id: number;
  type: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class NotificationsComponent {
  settingsService = inject(SettingsService);
  
  get notifications() {
    return this.settingsService.notifications();
  }

  get unreadCount() {
    return this.notifications.filter(n => !n.read).length;
  }

  markAsRead(n: any) {
    this.settingsService.markNotificationAsRead(n.id);
  }

  markAllRead() {
    this.settingsService.markAllNotificationsRead();
  }

  delete(id: number) {
    this.settingsService.deleteNotification(id);
  }

  iconFor(type: string) {
    return { 
      success: 'ti-circle-check', 
      warning: 'ti-alert-triangle', 
      danger: 'ti-alert-circle', 
      info: 'ti-info-circle' 
    }[type] || 'ti-bell';
  }
}