import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LaundryService } from '../../services/laundry.service';
import { Price } from '../../models/laundry.model';

@Component({
  selector: 'app-admin-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-services.component.html',
})
export class AdminServicesComponent implements OnInit {
  prices: Price[] = [];
  categories: string[] = [];
  showModal = false;
  editing: Price | null = null;
  loading = true;
  saving  = false;
  error   = '';

  form = { name:'', price:0, unit:'kg', category:'Giặt & Sấy' };
  units = ['kg','cái','bộ','đôi','chiếc','m²'];
  cats  = ['Giặt & Sấy','Giặt khô','Ủi','Giặt đặc biệt'];

  constructor(private svc: LaundryService) {}

  ngOnInit() {
    this.svc.getPrices().subscribe(p => {
      this.prices = p;
      this.categories = [...new Set(p.map(x => x.category))];
      this.loading = false;
    });
  }

  getByCategory(cat: string) { return this.prices.filter(p => p.category === cat); }

  openAdd() { this.editing = null; this.form = { name:'', price:0, unit:'kg', category:'Giặt & Sấy' }; this.error = ''; this.showModal = true; }
  openEdit(p: Price) { this.editing = p; this.form = { name:p.name, price:p.price, unit:p.unit, category:p.category }; this.error = ''; this.showModal = true; }

  save() {
    if (!this.form.name || !this.form.price) { this.error = 'Vui lòng nhập đủ thông tin!'; return; }
    this.saving = true;
    const obs = this.editing ? this.svc.updatePrice({ ...this.editing, ...this.form }) : this.svc.addPrice(this.form);
    obs.subscribe({ next: () => { this.showModal = false; this.saving = false; }, error: (e) => { this.error = e.message; this.saving = false; } });
  }

  delete(id: number) { if (confirm('Xoá dịch vụ này?')) this.svc.deletePrice(id).subscribe(); }
  formatMoney(n: number) { return this.svc.formatMoney(n); }

  catIcon(c: string): string {
    const m: any = { 'Giặt & Sấy':'🫧','Giặt khô':'👔','Ủi':'🔥','Giặt đặc biệt':'🌟' };
    return m[c] || '📦';
  }
}
