import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginRequest } from '../../models/login-request';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { LoginResponse } from '../../models/login-response';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  newRequest = {
    email: '',
    password: ''
  }

  constructor(
    private authService: AuthService,
    private rout: Router
  ) { }

  goToRegister() {
    this.rout.navigate(['/register']);
  }

  login() {
    const request: LoginRequest = {
      email: this.newRequest.email,
      password: this.newRequest.password
    }

    this.authService.loginUser(request).subscribe((resp: LoginResponse) => {
      localStorage.setItem('accessToken', resp.token);
      this.authService.setLoggedIn(true);
      this.rout.navigate(['/elections']);
    },
      (err: any) => {
        if (err.status === 403) {
          console.error('Wrong email or password!');
        } else {
          console.error('Server not working!');
        }
      })
  }
}


