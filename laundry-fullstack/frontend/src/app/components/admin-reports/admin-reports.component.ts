import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LaundryService } from '../../services/laundry.service';
import { Order } from '../../models/laundry.model';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="adm-page">
      <div class="adm-page-header">
        <div>
          <h1 class="adm-page-title">Reports</h1>
          <p class="adm-page-sub">Analytics and business insights</p>
        </div>
        <button class="btn-adm-primary">⬇ Export Report</button>
      </div>

      <div class="adm-stats-row">
        <div class="adm-stat-card">
          <div class="adm-stat-label">Tổng doanh thu</div>
          <div class="adm-stat-value">{{ fmt(totalRevenue) }}</div>
          <div class="adm-stat-badge badge-up">Tất cả đơn</div>
        </div>
        <div class="adm-stat-card">
          <div class="adm-stat-label">Đã hoàn thành</div>
          <div class="adm-stat-value">{{ delivered }}</div>
          <div class="adm-stat-badge badge-up">đơn giao thành công</div>
        </div>
        <div class="adm-stat-card">
          <div class="adm-stat-label">Đang xử lý</div>
          <div class="adm-stat-value">{{ processing }}</div>
          <div class="adm-stat-badge badge-neutral">đơn hiện tại</div>
        </div>
        <div class="adm-stat-card">
          <div class="adm-stat-label">Đã huỷ</div>
          <div class="adm-stat-value">{{ cancelled }}</div>
          <div class="adm-stat-badge badge-down">đơn bị huỷ</div>
        </div>
      </div>

      <div class="adm-card">
        <div class="adm-card-header">
          <h3 class="adm-card-title">📊 Phân tích trạng thái đơn hàng</h3>
        </div>
        <div class="adm-card-body">
          <div class="report-status-bars">
            <div class="report-bar-item" *ngFor="let s of statusData">
              <div class="report-bar-label">
                <span class="badge-status" [ngClass]="s.cls">{{ s.label }}</span>
                <span class="report-bar-count">{{ s.count }} đơn</span>
              </div>
              <div class="report-bar-track">
                <div class="report-bar-fill" [style.width.%]="s.pct" [style.background]="s.color"></div>
              </div>
              <span class="report-bar-pct">{{ s.pct }}%</span>
            </div>
          </div>
        </div>
      </div>

      <div class="adm-card">
        <div class="adm-card-header">
          <h3 class="adm-card-title">💰 Top đơn hàng giá trị cao nhất</h3>
        </div>
        <div class="table-wrap">
          <table class="adm-table">
            <thead><tr><th>ORDER ID</th><th>TRẠNG THÁI</th><th>NGÀY HẸN</th><th>TỔNG TIỀN</th></tr></thead>
            <tbody>
              <tr *ngFor="let o of topOrders">
                <td><span class="order-id">{{ o.id }}</span></td>
                <td><span class="badge-status" [ngClass]="statusCls(o.status)">{{ statusLbl(o.status) }}</span></td>
                <td>{{ o.dueDate }}</td>
                <td><b class="price-highlight">{{ fmt(o.total) }}</b></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class AdminReportsComponent implements OnInit {
  orders: Order[] = [];
  totalRevenue = 0;
  delivered = 0;
  processing = 0;
  cancelled = 0;
  statusData: any[] = [];
  topOrders: Order[] = [];

  constructor(private svc: LaundryService) {}

  ngOnInit() {
    this.svc.getOrders().subscribe(orders => {
      this.orders = orders;
      this.totalRevenue = orders.reduce((s, o) => s + o.total, 0);
      this.delivered  = orders.filter(o => o.status === 'delivered').length;
      this.processing = orders.filter(o => ['new','washing'].includes(o.status)).length;
      this.cancelled  = orders.filter(o => o.status === 'cancelled').length;
      const total = orders.length || 1;
      this.statusData = [
        { label:'Mới nhận',   cls:'badge-new',       color:'#2563eb', count: orders.filter(o=>o.status==='new').length,       pct: Math.round(orders.filter(o=>o.status==='new').length/total*100) },
        { label:'Đang giặt',  cls:'badge-washing',   color:'#f59e0b', count: orders.filter(o=>o.status==='washing').length,   pct: Math.round(orders.filter(o=>o.status==='washing').length/total*100) },
        { label:'Hoàn thành', cls:'badge-done',      color:'#22c55e', count: orders.filter(o=>o.status==='done').length,      pct: Math.round(orders.filter(o=>o.status==='done').length/total*100) },
        { label:'Đã giao',    cls:'badge-delivered', color:'#06b6d4', count: orders.filter(o=>o.status==='delivered').length, pct: Math.round(orders.filter(o=>o.status==='delivered').length/total*100) },
        { label:'Đã huỷ',    cls:'badge-cancelled', color:'#ef4444', count: orders.filter(o=>o.status==='cancelled').length, pct: Math.round(orders.filter(o=>o.status==='cancelled').length/total*100) },
      ];
      this.topOrders = [...orders].sort((a,b) => b.total - a.total).slice(0,5);
    });
  }

  fmt(n: number) { return this.svc.formatMoney(n); }
  statusLbl(s: string) { return this.svc.getStatusLabel(s); }
  statusCls(s: string) { return this.svc.getStatusClass(s); }
}
