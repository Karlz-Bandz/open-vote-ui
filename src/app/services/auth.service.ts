import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RegisterRequest } from '../models/register-request';
import { environment } from '../environment/environment';
import { UserResponse } from '../models/user-response';
import { BehaviorSubject, Observable } from 'rxjs';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  private router = inject(Router);

  private loggedIn = new BehaviorSubject<boolean>(
    !!localStorage.getItem('accessToken')
  );

  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(
    private http: HttpClient
  ) { }

  setLoggedIn(isLoggedIn: boolean): void {
    this.loggedIn.next(isLoggedIn);
  }

  logOut(): void {
    localStorage.removeItem('accessToken');
    this.loggedIn.next(false);
    this.router.navigate(['/login']);

  }

  loginUser(user: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, user)
  }

  registerUser(user: RegisterRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.apiUrl}/auth/register`, user);
  }
}
