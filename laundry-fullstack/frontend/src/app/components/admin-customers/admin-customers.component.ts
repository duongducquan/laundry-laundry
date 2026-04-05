import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LaundryService } from '../../services/laundry.service';
import { Customer } from '../../models/laundry.model';

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-customers.component.html',
})
export class AdminCustomersComponent implements OnInit {
  customers: Customer[] = [];
  searchText = '';
  showModal  = false;
  editing: Customer | null = null;
  loading = true;
  saving  = false;
  error   = '';

  form: Omit<Customer,'id'> = { name:'', phone:'', address:'', email:'', note:'' };

  constructor(private svc: LaundryService) {}

  ngOnInit() {
    this.svc.getCustomers().subscribe(c => { this.customers = c; this.loading = false; });
  }

  get filtered() {
    return this.customers.filter(c =>
      !this.searchText || (c.name + c.phone + (c.email||'')).toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openAdd() { this.editing = null; this.form = { name:'', phone:'', address:'', email:'', note:'' }; this.error = ''; this.showModal = true; }
  openEdit(c: Customer) { this.editing = c; this.form = { name:c.name, phone:c.phone, address:c.address||'', email:c.email||'', note:c.note||'' }; this.error = ''; this.showModal = true; }

  save() {
    if (!this.form.name || !this.form.phone) { this.error = 'Vui lòng nhập họ tên và số điện thoại!'; return; }
    this.saving = true;
    const obs = this.editing ? this.svc.updateCustomer({ ...this.editing, ...this.form }) : this.svc.addCustomer(this.form);
    obs.subscribe({ next: () => { this.showModal = false; this.saving = false; }, error: (e) => { this.error = e.message; this.saving = false; } });
  }

  delete(id: number) { if (confirm('Xoá khách hàng này?')) this.svc.deleteCustomer(id).subscribe(); }

  initials(name: string): string { return name.split(' ').slice(-2).map((w:string) => w[0]).join('').toUpperCase(); }
}
