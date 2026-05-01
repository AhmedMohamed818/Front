import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'register',
    loadComponent: () =>
      import('./auth/pages/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'setpassword',
    loadComponent: () =>
      import('./auth/pages/setpassword/setpassword.component').then(m => m.SetPasswordComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/pages/login/login.component').then(m => m.LoginComponent)
  },

  { path: '**', redirectTo: '/login' }
];