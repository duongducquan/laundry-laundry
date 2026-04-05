import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Customer, Order, Price, DashboardStats } from '../models/laundry.model';

@Injectable({ providedIn: 'root' })
export class LaundryService {
  private api = 'http://localhost:3000/api';

  private customers$ = new BehaviorSubject<Customer[]>([]);
  private orders$    = new BehaviorSubject<Order[]>([]);
  private prices$    = new BehaviorSubject<Price[]>([]);

  constructor(private http: HttpClient) {
    this.loadAll();
  }

  loadAll() {
    this.http.get<Customer[]>(`${this.api}/customers`).subscribe(d => this.customers$.next(d));
    this.http.get<Order[]>(`${this.api}/orders`).subscribe(d => this.orders$.next(d));
    this.http.get<Price[]>(`${this.api}/prices`).subscribe(d => this.prices$.next(d));
  }

  // ── Getters ──
  getCustomers(): Observable<Customer[]> { return this.customers$.asObservable(); }
  getOrders():    Observable<Order[]>    { return this.orders$.asObservable(); }
  getPrices():    Observable<Price[]>    { return this.prices$.asObservable(); }
  getDashboard(): Observable<DashboardStats> { return this.http.get<DashboardStats>(`${this.api}/dashboard`); }

  getCustomerById(id: number) { return this.customers$.value.find(c => c.id === id); }
  getPriceById(id: number)    { return this.prices$.value.find(p => p.id === id); }

  // ── Customer CRUD ──
  addCustomer(c: Omit<Customer,'id'>): Observable<Customer> {
    return this.http.post<Customer>(`${this.api}/customers`, c).pipe(
      tap(() => this.http.get<Customer[]>(`${this.api}/customers`).subscribe(d => this.customers$.next(d)))
    );
  }
  updateCustomer(c: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.api}/customers/${c.id}`, c).pipe(
      tap(() => this.http.get<Customer[]>(`${this.api}/customers`).subscribe(d => this.customers$.next(d)))
    );
  }
  deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${this.api}/customers/${id}`).pipe(
      tap(() => this.customers$.next(this.customers$.value.filter(c => c.id !== id)))
    );
  }

  // ── Order CRUD ──
  addOrder(o: Omit<Order,'id'|'createdAt'>): Observable<any> {
    return this.http.post(`${this.api}/orders`, o).pipe(
      tap(() => this.http.get<Order[]>(`${this.api}/orders`).subscribe(d => this.orders$.next(d)))
    );
  }
  updateOrderStatus(id: string, status: Order['status']): Observable<any> {
    return this.http.put(`${this.api}/orders/${id}/status`, { status }).pipe(
      tap(() => this.orders$.next(this.orders$.value.map(o => o.id === id ? { ...o, status } : o)))
    );
  }
  deleteOrder(id: string): Observable<any> {
    return this.http.delete(`${this.api}/orders/${id}`).pipe(
      tap(() => this.orders$.next(this.orders$.value.filter(o => o.id !== id)))
    );
  }

  // ── Price CRUD ──
  addPrice(p: Omit<Price,'id'>): Observable<Price> {
    return this.http.post<Price>(`${this.api}/prices`, p).pipe(
      tap(() => this.http.get<Price[]>(`${this.api}/prices`).subscribe(d => this.prices$.next(d)))
    );
  }
  updatePrice(p: Price): Observable<Price> {
    return this.http.put<Price>(`${this.api}/prices/${p.id}`, p).pipe(
      tap(() => this.http.get<Price[]>(`${this.api}/prices`).subscribe(d => this.prices$.next(d)))
    );
  }
  deletePrice(id: number): Observable<any> {
    return this.http.delete(`${this.api}/prices/${id}`).pipe(
      tap(() => this.prices$.next(this.prices$.value.filter(p => p.id !== id)))
    );
  }

  // ── Helpers ──
  formatMoney(n: number): string { return n.toLocaleString('vi-VN') + 'đ'; }
  getStatusLabel(s: string): string {
    const m: any = { new:'Mới nhận', washing:'Đang giặt', done:'Hoàn thành', delivered:'Đã giao', cancelled:'Đã huỷ' };
    return m[s] || s;
  }
  getStatusClass(s: string): string {
    const m: any = { new:'badge-new', washing:'badge-washing', done:'badge-done', delivered:'badge-delivered', cancelled:'badge-cancelled' };
    return m[s] || '';
  }
}
