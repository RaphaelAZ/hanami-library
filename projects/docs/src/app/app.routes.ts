import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/components/core',
    pathMatch: 'full'
  },
  {
    path: 'components',
    children: [
      {
        path: 'core',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/core/core.component').then(m => m.CoreComponent)
          },
          {
            path: 'button',
            loadComponent: () => import('./pages/core/button/button.component').then(m => m.ButtonPageComponent)
          },
          // {
          //   path: 'badge',
          //   loadComponent: () => import('./pages/core/badge/badge.component').then(m => m.BadgePageComponent)
          // }
        ]
      },
      {
        path: 'forms',
        loadComponent: () => import('./pages/forms/forms.component').then(m => m.FormsComponent)
      }
    ]
  }
];

