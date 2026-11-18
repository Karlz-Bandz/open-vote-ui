import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('accessToken');

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    catchError(error => {
      const isAuthRequest =
        req.url.includes('/auth/login') ||
        req.url.includes('/auth/register');

      if (error.status === 401 && !isAuthRequest) {
        localStorage.removeItem('accessToken');
        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};