import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
   credentials = {
    email: '',
    password: ''
  };
  rememberMe: boolean = false;
  showPassword: boolean = false;
  message: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.auth.login(this.credentials).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.access);
        this.router.navigate(['/offres']);
      },
      error: (err) => {
        this.message = 'Identifiants incorrects.';
      }
    });
  }
}
