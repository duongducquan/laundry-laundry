import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-public-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="pub-nav">
      <div class="pub-nav-inner">
        <a routerLink="/" class="pub-nav-brand">Lumiere Laundry</a>
        <div class="pub-nav-links">
          <a routerLink="/" routerLinkActive="pub-nav-active" [routerLinkActiveOptions]="{exact:true}">Trang chủ</a>
          <a routerLink="/products" routerLinkActive="pub-nav-active">Sản phẩm</a>
          <a routerLink="/about" routerLinkActive="pub-nav-active">Giới thiệu</a>
          <a routerLink="/contact" routerLinkActive="pub-nav-active">Liên hệ</a>
        </div>
        <a routerLink="/contact" class="pub-nav-cta">Đặt lịch ngay</a>
      </div>
    </nav>
  `,
})
export class PublicNavComponent {}
