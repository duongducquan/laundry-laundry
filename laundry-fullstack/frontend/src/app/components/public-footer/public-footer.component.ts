import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-public-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="pub-footer">
      <div class="pub-footer-inner">
        <div class="footer-brand-col">
          <div class="footer-brand">Lumiere Laundry</div>
          <p class="footer-brand-desc">Mang lại sự tươi mới và tinh tế cho từng trang phục của bạn. Dịch vụ giặt là chuyên nghiệp hàng đầu.</p>
          <div class="footer-socials">
            <a href="#" class="footer-social">🌐</a>
            <a href="#" class="footer-social">📘</a>
          </div>
        </div>
        <div class="footer-col">
          <h6 class="footer-col-title">Dịch vụ</h6>
          <ul>
            <li><a routerLink="/products">Giặt ủi gia đình</a></li>
            <li><a routerLink="/products">Giặt khô cao cấp</a></li>
            <li><a routerLink="/products">Chăm sóc giày & túi</a></li>
            <li><a routerLink="/products">Dịch vụ doanh nghiệp</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h6 class="footer-col-title">Công ty</h6>
          <ul>
            <li><a routerLink="/about">Về chúng tôi</a></li>
            <li><a routerLink="/contact">Câu hỏi thường gặp</a></li>
            <li><a href="#">Chính sách bảo mật</a></li>
            <li><a href="#">Tuyển dụng</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h6 class="footer-col-title">Liên hệ</h6>
          <p>📍 123 Nguyễn Huệ, Quận 1, TP.HCM</p>
          <p>📞 1900 1234</p>
          <p>✉️ hello&#64;lumierelaundy.vn</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 Lumiere Fabric Care. Liquid Precision in Every Thread.</p>
      </div>
    </footer>
  `,
})
export class PublicFooterComponent {}
