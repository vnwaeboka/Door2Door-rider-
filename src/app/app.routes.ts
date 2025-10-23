import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./auth-layout/auth-layout').then((c) => c.AuthLayout),
  },
  {
    path: 'main',
    loadChildren: () => import('./main-layout/main.routes'),
  },
];
