import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
    imports: [ NgIf, FormsModule, HttpClientModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = signal('');
  password = signal('');
  errorMsg = signal('');

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    if (!this.email() || !this.password()) {
      this.errorMsg.set('Email & Password required');
      return;
    }

    this.auth.login({ email: this.email(), password: this.password() })
      .subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => this.errorMsg.set('Invalid credentials')
      });
  }
}
