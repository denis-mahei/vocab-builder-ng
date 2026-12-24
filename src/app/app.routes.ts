import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';
import { guestGuard } from './auth/guest-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dictionary',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () =>
      import('./auth/auth-layout/auth-layout').then((m) => m.AuthLayout),
    canActivate: [guestGuard],
    children: [
      {
        path: 'register',
        loadComponent: () =>
          import('./auth/register/register').then((m) => m.Register),
        title: 'Register',
      },
      {
        path: 'login',
        loadComponent: () => import('./auth/login/login').then((m) => m.Login),
        title: 'Login',
      },
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    canActivate: [authGuard],
    children: [
      {
        path: 'dictionary',
        loadComponent: () =>
          import('./dictionary/dictionary').then((m) => m.Dictionary),
        title: 'Dictionary',
      },
      {
        path: 'training',
        loadComponent: () =>
          import('./training/training').then((m) => m.Training),
        title: 'Training',
      },
      {
        path: 'recommend',
        loadComponent: () =>
          import('./recommend/recommend').then((m) => m.Recommend),
        title: 'Recommend',
      },
    ],
  },
];
