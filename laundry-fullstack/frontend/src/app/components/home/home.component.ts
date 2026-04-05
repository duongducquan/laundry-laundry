import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  testimonials = [
    { name: 'Minh Anh', district: 'Quận 1, TP.HCM', text: 'Dịch vụ tuyệt vời! Quần áo của tôi không chỉ sạch mà còn có mùi hương rất nhẹ nhàng, sang trọng. Sẽ ủng hộ lâu dài.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { name: 'Hoàng Nam', district: 'Quận 7, TP.HCM', text: 'Giao nhận tận nơi rất đúng giờ. Tiết kiệm được bao nhiêu thời gian cuối tuần cho gia đình.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Thanh Hằng', district: 'Quận 3, TP.HCM', text: 'Đồ lụa và áo vest của tôi được chăm sóc cực kỳ tốt. Cảm ơn đội ngũ Lumiere rất nhiều!', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
  ];
}
