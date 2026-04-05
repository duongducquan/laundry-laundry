import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  navItems = [
    { path: '/admin/dashboard', icon: '⊞', label: 'Dashboard' },
    { path: '/admin/orders', icon: '📋', label: 'Orders' },
    { path: '/admin/customers', icon: '👤', label: 'Customers' },
    { path: '/admin/services', icon: '🧺', label: 'Services' },
    { path: '/admin/reports', icon: '📊', label: 'Reports' },
    { path: '/admin/settings', icon: '⚙', label: 'Settings' },
  ];
}
