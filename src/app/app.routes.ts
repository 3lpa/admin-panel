import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { AuthGuard } from './core/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard-module')
            .then(m => m.DashboardModule),
              canActivate: [AuthGuard],
        data: { roles: ['Admin', 'Editor', 'Viewer'] }
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users-module')
            .then(m => m.UsersModule),
              canActivate: [AuthGuard],
  data: { roles: ['Admin'] }
      }
    ]
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth-module')
        .then(m => m.AuthModule)
  },
  { path: '**', redirectTo: 'dashboard' }
];
