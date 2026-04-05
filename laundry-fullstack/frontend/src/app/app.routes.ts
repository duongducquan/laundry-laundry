import { Routes } from '@angular/router';
import { HomeComponent }            from './components/home/home.component';
import { ProductsComponent }        from './components/products/products.component';
import { AboutComponent }           from './components/about/about.component';
import { ContactComponent }         from './components/contact/contact.component';
import { AdminLayoutComponent }     from './components/admin-layout/admin-layout.component';
import { AdminDashboardComponent }  from './components/admin-dashboard/admin-dashboard.component';
import { AdminOrdersComponent }     from './components/admin-orders/admin-orders.component';
import { AdminCustomersComponent }  from './components/admin-customers/admin-customers.component';
import { AdminServicesComponent }   from './components/admin-services/admin-services.component';
import { AdminReportsComponent }    from './components/admin-reports/admin-reports.component';
import { AdminSettingsComponent }   from './components/admin-settings/admin-settings.component';

export const routes: Routes = [
  // Public pages
  { path: '',         component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'about',    component: AboutComponent },
  { path: 'contact',  component: ContactComponent },

  // Admin pages
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '',          redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'orders',    component: AdminOrdersComponent },
      { path: 'customers', component: AdminCustomersComponent },
      { path: 'services',  component: AdminServicesComponent },
      { path: 'reports',   component: AdminReportsComponent },
      { path: 'settings',  component: AdminSettingsComponent },
    ]
  },

  // Legacy redirects
  { path: 'dashboard',  redirectTo: 'admin/dashboard' },
  { path: 'orders',     redirectTo: 'admin/orders' },
  { path: 'customers',  redirectTo: 'admin/customers' },
  { path: 'price-list', redirectTo: 'admin/services' },

  { path: '**', redirectTo: '' }
];
