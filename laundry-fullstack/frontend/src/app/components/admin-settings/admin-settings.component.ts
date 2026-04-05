import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="adm-page">
      <div class="adm-page-header">
        <div>
          <h1 class="adm-page-title">Settings</h1>
          <p class="adm-page-sub">System configuration and preferences</p>
        </div>
        <button class="btn-adm-primary" (click)="save()">💾 Save Changes</button>
      </div>

      <div *ngIf="saved" class="success-banner">✅ Cài đặt đã được lưu thành công!</div>

      <div class="adm-card mb-6">
        <div class="adm-card-header"><h3 class="adm-card-title">🏢 Thông tin cửa hàng</h3></div>
        <div class="adm-card-body settings-grid">
          <div class="form-group">
            <label class="form-label">Tên cửa hàng</label>
            <input [(ngModel)]="settings.shopName" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Hotline</label>
            <input [(ngModel)]="settings.hotline" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input [(ngModel)]="settings.email" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Địa chỉ</label>
            <input [(ngModel)]="settings.address" class="form-control" />
          </div>
        </div>
      </div>

      <div class="adm-card mb-6">
        <div class="adm-card-header"><h3 class="adm-card-title">⚙ Cài đặt hệ thống</h3></div>
        <div class="adm-card-body settings-grid">
          <div class="form-group">
            <label class="form-label">Thời gian xử lý mặc định (giờ)</label>
            <input type="number" [(ngModel)]="settings.defaultProcessingTime" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Bán kính giao hàng miễn phí (km)</label>
            <input type="number" [(ngModel)]="settings.freeDeliveryRadius" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Đơn hàng tối thiểu miễn phí giao (VNĐ)</label>
            <input type="number" [(ngModel)]="settings.minOrderFreeDelivery" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Múi giờ</label>
            <select [(ngModel)]="settings.timezone" class="form-control">
              <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh (UTC+7)</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
        </div>
      </div>

      <div class="adm-card">
        <div class="adm-card-header"><h3 class="adm-card-title">🔔 Thông báo</h3></div>
        <div class="adm-card-body">
          <div class="setting-toggle" *ngFor="let n of notifications">
            <div>
              <div class="toggle-label">{{ n.label }}</div>
              <div class="toggle-desc">{{ n.desc }}</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" [(ngModel)]="n.enabled" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AdminSettingsComponent {
  saved = false;

  settings = {
    shopName: 'Lumiere Laundry',
    hotline: '1900 6789',
    email: 'hello@lumiere.vn',
    address: '246 Đường Lê Văn Sỹ, Phường 1, Tân Bình, TP.HCM',
    defaultProcessingTime: 24,
    freeDeliveryRadius: 5,
    minOrderFreeDelivery: 500000,
    timezone: 'Asia/Ho_Chi_Minh',
  };

  notifications = [
    { label: 'Đơn hàng mới', desc: 'Nhận thông báo khi có đơn hàng mới được tạo', enabled: true },
    { label: 'Đơn hoàn thành', desc: 'Thông báo khi đơn hàng hoàn thành xử lý', enabled: true },
    { label: 'Khách hàng mới', desc: 'Thông báo khi có khách hàng mới đăng ký', enabled: false },
    { label: 'Báo cáo hàng ngày', desc: 'Nhận báo cáo tổng kết mỗi ngày lúc 8:00 sáng', enabled: true },
  ];

  save() { this.saved = true; setTimeout(() => this.saved = false, 3000); }
}
