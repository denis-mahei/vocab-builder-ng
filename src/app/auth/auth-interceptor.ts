import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Notifications } from '../shared/toast/notifications';
import { Auth } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const notify = inject(Notifications);
  const auth = inject(Auth);
  const token = localStorage.getItem('token');

  if (!token) {
    return next(req);
  }

  const newReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`),
  });
  return next(newReq).pipe(
    catchError((err) => {
      if (err instanceof HttpErrorResponse && err.status === 401) {
        auth.clearSession();
        notify.showError('Session expired');
        router.navigate(['/login']);
      }
      return throwError(() => err);
    }),
  );
};
