import { Component, inject, HostListener } from '@angular/core';
import { RouterLink, RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SettingsService } from './settings.service';
import { TranslatePipe } from './translate.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterModule, CommonModule, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  showNotifications = false;
  showProfile = false;
  showSettings = false;

  settingsService = inject(SettingsService);

  constructor(private router: Router) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    this.closeAllMenus();
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showProfile = false;
    this.showSettings = false;
  }

  toggleProfile(): void {
    this.showProfile = !this.showProfile;
    this.showNotifications = false;
    this.showSettings = false;
  }

  toggleSettings(): void {
    this.showSettings = !this.showSettings;
    this.showNotifications = false;
    this.showProfile = false;
  }

  logout(): void {
    // Clear user profile so next login gets a fresh state
    localStorage.removeItem('userProfile');
    this.settingsService.updateProfile({
      name: 'Admin User',
      email: 'admin@medicare.com',
      role: 'Administrator'
    });
    this.router.navigate(['/login']);
  }

  closeAllMenus(): void {
    this.showNotifications = false;
    this.showProfile = false;
    this.showSettings = false;
  }

  viewAllNotifications(): void {
    this.closeAllMenus();
    this.router.navigate(['/notifications']);
  }

  viewMoreSettings(): void {
    this.router.navigate(['/settings']);
    this.closeAllMenus();
  }

  changeTheme(): void {
    this.settingsService.toggleTheme();
  }

  toggleNotificationPref(): void {
    this.settingsService.toggleNotifications();
  }

  changePassword(): void {
    this.router.navigate(['/settings']);
    this.closeAllMenus();
  }

  async backupData(): Promise<void> {
    const confirmBackup = confirm('Do you want to start the data backup process?');
    if (confirmBackup) {
      try {
        await this.settingsService.backupData();
        alert('💾 Data backed up successfully!');
      } catch (error) {
        alert('❌ Backup failed. Please try again.');
      }
    }
    this.closeAllMenus();
  }
}