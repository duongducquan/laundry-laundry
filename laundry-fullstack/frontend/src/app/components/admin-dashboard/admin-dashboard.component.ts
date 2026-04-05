import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LaundryService } from '../../services/laundry.service';
import { Order, Customer, DashboardStats } from '../../models/laundry.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent implements OnInit {
  orders: Order[] = [];
  customers: Customer[] = [];
  recentOrders: Order[] = [];
  stats: DashboardStats = { totalRevenue: 0, totalOrders: 0, processing: 0, totalCustomers: 0 };
  loading = true;

  serviceMix = [
    { name: 'Dry Cleaning', pct: 42, color: '#2563eb' },
    { name: 'Wash & Fold', pct: 38, color: '#93c5fd' },
    { name: 'Leather Care', pct: 20, color: '#dbeafe' },
  ];

  monthlyData = [
    { month: 'JAN', val: 60 }, { month: 'FEB', val: 78 }, { month: 'MAR', val: 48 },
    { month: 'APR', val: 95 }, { month: 'MAY', val: 82 }, { month: 'JUN', val: 88 }, { month: 'JUL', val: 75 },
  ];

  constructor(private svc: LaundryService) {}

  ngOnInit() {
    this.svc.getDashboard().subscribe(s => { this.stats = s; this.loading = false; });
    this.svc.getOrders().subscribe(o => { this.orders = o; this.recentOrders = o.slice(0, 5); });
    this.svc.getCustomers().subscribe(c => this.customers = c);
  }

  getCustomerName(id: number): string { return this.svc.getCustomerById(id)?.name || '—'; }
  formatMoney(n: number): string       { return this.svc.formatMoney(n); }
  getStatusLabel(s: string): string    { return this.svc.getStatusLabel(s); }
  getStatusClass(s: string): string    { return this.svc.getStatusClass(s); }

  get maxBarVal() { return Math.max(...this.monthlyData.map(d => d.val)); }
  barHeight(val: number): number { return (val / this.maxBarVal) * 100; }
}
