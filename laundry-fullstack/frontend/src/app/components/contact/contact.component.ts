import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  form = { name: '', phone: '', email: '', message: '' };
  submitted = false;

  faqs = [
    { q: 'Thời gian xử lý một đơn hàng là bao lâu?', a: 'Thông thường, Lumiere cam kết hoàn thành và giao trả trang phục trong vòng 24 - 48 giờ. Đối với dịch vụ Express (Hỏa tốc), thời gian có thể rút ngắn xuống còn 6 - 12 giờ.', open: true },
    { q: 'Lumiere có nhận giặt các loại vải lụa tơ tằm không?', a: 'Chắc chắn rồi. Chúng tôi chuyên xử lý các chất liệu nhạy cảm như lụa, cashmere, và len bằng công nghệ giặt khô (Dry Cleaning) chuyên biệt, bảo vệ cấu trúc sợi vải tuyệt đối.', open: false },
    { q: 'Chính sách giao nhận tại nhà như thế nào?', a: 'Lumiere miễn phí giao nhận cho các đơn hàng trên 500.000đ trong bán kính 5km. Bạn chỉ cần đặt lịch qua app hoặc hotline, nhân viên sẽ đến nhận đồ tại nhà.', open: false },
  ];

  toggleFaq(i: number) {
    this.faqs[i].open = !this.faqs[i].open;
  }

  submitForm() {
    this.submitted = true;
    this.form = { name: '', phone: '', email: '', message: '' };
  }
}
