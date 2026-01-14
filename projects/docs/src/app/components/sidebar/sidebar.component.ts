import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface NavCategory {
  name: string;
  icon?: string;
  items: NavItem[];
  expanded?: boolean;
}

interface NavItem {
  label: string;
  route: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  categories: NavCategory[] = [
    {
      name: 'Composants',
      expanded: true,
      items: [
        {
          label: 'Core',
          route: '/components/core',
          children: [
            { label: 'Button', route: '/components/core/button' },
            { label: 'Badge', route: '/components/core/badge' }
          ]
        },
        {
          label: 'Forms',
          route: '/components/forms',
          children: []
        }
      ]
    }
  ];

  toggleCategory(category: NavCategory): void {
    category.expanded = !category.expanded;
  }
}

