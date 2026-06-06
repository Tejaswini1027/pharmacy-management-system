import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '../../settings.service';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css']
})
export class SettingsComponent {
  settingsService = inject(SettingsService);

  showPasswordForm = false;
  showProfileForm = false;
  
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  
  profileName = this.settingsService.userProfile().name;
  profileEmail = this.settingsService.userProfile().email;

  message = '';
  isError = false;
  isProcessing = false;

  toggleTheme() {
    this.settingsService.toggleTheme();
  }

  toggleNotifications() {
    this.settingsService.toggleNotifications();
  }

  onLanguageChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.settingsService.setLanguage(select.value);
  }

  updateProfile() {
    if (!this.profileName || !this.profileEmail) {
      this.showMessage('Name and Email are required', true);
      return;
    }
    this.isProcessing = true;
    try {
      this.settingsService.updateProfile({ 
        name: this.profileName, 
        email: this.profileEmail,
        avatar: `https://i.pravatar.cc/150?u=${this.profileName.replace(/\s/g, '')}`
      });
      this.showMessage('Profile updated successfully');
      this.showProfileForm = false;
    } catch (e) {
      this.showMessage('Failed to update profile', true);
    } finally {
      this.isProcessing = false;
    }
  }

  async changePassword() {
    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.showMessage('Please fill all fields', true);
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.showMessage('New passwords do not match', true);
      return;
    }

    this.isProcessing = true;
    try {
      this.showMessage('Updating password...');
      await this.settingsService.changePassword(this.currentPassword, this.newPassword);
      this.showMessage('Password changed successfully');
      this.resetPasswordFields();
      this.showPasswordForm = false;
    } catch (error: any) {
      this.showMessage(error.message || 'Failed to change password', true);
    } finally {
      this.isProcessing = false;
    }
  }

  async onBackup() {
    this.isProcessing = true;
    try {
      this.showMessage('Starting backup...');
      await this.settingsService.backupData();
      this.showMessage('Backup completed successfully');
    } catch (error) {
      this.showMessage('Backup failed. Please try again.', true);
    } finally {
      this.isProcessing = false;
    }
  }

  private showMessage(text: string, isError = false) {
    this.message = text;
    this.isError = isError;
    if (!isError) {
      setTimeout(() => { if (this.message === text) this.message = ''; }, 3000);
    }
  }

  private resetPasswordFields() {
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }
}
