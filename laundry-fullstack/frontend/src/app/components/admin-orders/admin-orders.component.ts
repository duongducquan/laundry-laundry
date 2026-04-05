import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LaundryService } from '../../services/laundry.service';
import { Order, Customer, Price } from '../../models/laundry.model';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-orders.component.html',
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  filtered: Order[] = [];
  customers: Customer[] = [];
  prices: Price[] = [];

  filterStatus = 'all';
  searchText   = '';
  showModal    = false;
  loading      = true;
  saving       = false;
  error        = '';

  newOrder = {
    customerId: 0,
    dueDate: '',
    note: '',
    selectedPrices: {} as Record<number, number>
  };

  constructor(private svc: LaundryService) {}

  ngOnInit() {
    this.svc.getOrders().subscribe(o => { this.orders = o; this.applyFilter(); this.loading = false; });
    this.svc.getCustomers().subscribe(c => this.customers = c);
    this.svc.getPrices().subscribe(p => this.prices = p);
    const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
    this.newOrder.dueDate = tmr.toISOString().slice(0, 10);
  }

  applyFilter() {
    this.filtered = this.orders.filter(o => {
      const matchStatus = this.filterStatus === 'all' || o.status === this.filterStatus;
      const cName = this.svc.getCustomerById(o.customerId)?.name || '';
      const matchSearch = !this.searchText ||
        o.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        cName.toLowerCase().includes(this.searchText.toLowerCase());
      return matchStatus && matchSearch;
    });
  }

  setFilter(s: string) { this.filterStatus = s; this.applyFilter(); }

  getCustomerName(id: number)  { return this.svc.getCustomerById(id)?.name  || '—'; }
  getCustomerPhone(id: number) { return this.svc.getCustomerById(id)?.phone || ''; }
  formatMoney(n: number)       { return this.svc.formatMoney(n); }
  getStatusLabel(s: string)    { return this.svc.getStatusLabel(s); }
  getStatusClass(s: string)    { return this.svc.getStatusClass(s); }

  calcTotal(): number {
    return Object.entries(this.newOrder.selectedPrices).reduce((sum, [id, qty]) => {
      const p = this.svc.getPriceById(+id);
      return sum + (p ? p.price * (qty || 0) : 0);
    }, 0);
  }

  saveOrder() {
    const services = Object.entries(this.newOrder.selectedPrices)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({ priceId: +id, qty }));
    if (!this.newOrder.customerId || !services.length) {
      this.error = 'Vui lòng chọn khách hàng và ít nhất 1 dịch vụ!';
      return;
    }
    this.saving = true; this.error = '';
    this.svc.addOrder({
      customerId: this.newOrder.customerId,
      services,
      dueDate: this.newOrder.dueDate,
      status: 'new',
      total: this.calcTotal(),
      note: this.newOrder.note,
    }).subscribe({
      next: () => { this.showModal = false; this.saving = false; this.newOrder = { customerId: 0, dueDate: '', note: '', selectedPrices: {} }; },
      error: (e) => { this.error = e.message; this.saving = false; }
    });
  }

  updateStatus(id: string, status: Order['status']) { this.svc.updateOrderStatus(id, status).subscribe(); }
  deleteOrder(id: string) { if (confirm('Xoá đơn ' + id + '?')) this.svc.deleteOrder(id).subscribe(); }

  nextStatus(current: string): Order['status'] | null {
    const map: any = { new: 'washing', washing: 'done', done: 'delivered' };
    return map[current] || null;
  }
  nextStatusLabel(current: string): string {
    const map: any = { new: '▶ Bắt đầu giặt', washing: '✅ Xong', done: '🚚 Đã giao' };
    return map[current] || '';
  }

  statusFilters = [
    { val: 'all', label: 'Tất cả' },
    { val: 'new', label: 'Mới nhận' },
    { val: 'washing', label: 'Đang giặt' },
    { val: 'done', label: 'Hoàn thành' },
    { val: 'delivered', label: 'Đã giao' },
    { val: 'cancelled', label: 'Đã huỷ' },
  ];
}
