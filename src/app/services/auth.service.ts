import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RegisterRequest } from '../models/register-request';
import { environment } from '../environment/environment';
import { UserResponse } from '../models/user-response';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { JwtPayload } from '../models/jwt-payload';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  private router = inject(Router);

  private loggedIn = new BehaviorSubject<boolean>(
    !!localStorage.getItem('accessToken')
  );

  private userRole = new BehaviorSubject<string | null>(
    this.getRoleFromToken()
  );

  isLoggedIn$ = this.loggedIn.asObservable();
  idAdmin$ = this.userRole.asObservable().pipe(
    map(role => role === 'ROLE_ADMIN')
  );

  constructor(
    private http: HttpClient
  ) { }

  getRoleFromToken(): string | null {
    const token = localStorage.getItem('accessToken');

    if (!token) {
      return null;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.roles?.includes('ROLE_ADMIN') ? 'ROLE_ADMIN' : 'ROLE_USER';
    } catch {
      return null;
    }
  }

  setLoggedIn(isLoggedIn: boolean): void {
    this.loggedIn.next(isLoggedIn);
    this.userRole.next(isLoggedIn ? this.getRoleFromToken() : null);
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
