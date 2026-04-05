import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  stats = [
    { value: '10k+', label: 'Khách hàng tin tưởng' },
    { value: '15+', label: 'Năm kinh nghiệm chuyên sâu' },
  ];

  steps = [
    { icon: '🚚', title: 'Thu nhận', desc: 'Nhận đồ tại nhà hoặc quán, phân loại và gắn tag ngay tại chỗ.' },
    { icon: '💧', title: 'Làm sạch', desc: 'Sử dụng dung dịch Liquid Precision và công nghệ giặt hiện đại tốt nhất.' },
    { icon: '✨', title: 'Hoàn thiện', desc: 'Ủi hơi nước chuẩn áp suất cao, kiểm tra từng sản phẩm.' },
    { icon: '✅', title: 'Giao hàng', desc: 'Kiểm soát chất lượng cuối cùng và giao tận tay trong vòng 24-48h.' },
  ];

  team = [
    { name: 'Nguyễn Thu Thủy', role: 'Founder & Giám đốc điều hành', desc: 'Chuyên gia hàng đầu trong lĩnh vực nghiên cứu ngành dệt may và chăm sóc vải sợi cao cấp.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
    { name: 'Trần Minh Hoàng', role: 'Giám đốc kỹ thuật', desc: 'Kiểm soát và cải tiến quy trình nghiêm ngặt, đảm bảo mọi trang phục đều đạt chuẩn Lumiere.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
    { name: 'Lê Phương Anh', role: 'Trưởng bộ phận kiểm soát chất lượng', desc: 'Hơn 8 năm kinh nghiệm trong ngành, mang sứ hứng hướng dẫn đội ngũ tận tâm cho khách hàng.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  ];
}
