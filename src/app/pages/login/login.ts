import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SettingsService } from '../../settings.service';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, TranslatePipe],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  fullName: string = '';
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  loginError: string = '';

  constructor(private router: Router, private settingsService: SettingsService) {}

  login(): void {
    if (!this.fullName || !this.email || !this.password) {
      this.loginError = 'Please fill in all fields';
      return;
    }

    // Simple validation - in real app, call authentication service
    if (this.email && this.password.length >= 6) {
      // Save the user's name and email to the profile
      this.settingsService.updateProfile({
        name: this.fullName,
        email: this.email,
        role: 'Pharmacist'
      });
      this.router.navigate(['/dashboard']);
    } else {
      this.loginError = 'Invalid credentials. Password must be at least 6 characters.';
    }
  }
}
