import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterRequest } from '../../models/register-request';
import { AuthService } from '../../services/auth.service';
import { UserResponse } from '../../models/user-response';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  newRequest = {
    email: '',
    password: ''
  }

  constructor(
    private authService: AuthService,
    private rout: Router
  ) { }

  backToLogin() {
    this.rout.navigate(['/login']);
  }

  register() {
    const request: RegisterRequest = {
      email: this.newRequest.email,
      password: this.newRequest.password
    }

    this.authService.registerUser(request).subscribe((resp: UserResponse) => {
      console.log(resp.message);
      this.rout.navigate(['/login']);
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
