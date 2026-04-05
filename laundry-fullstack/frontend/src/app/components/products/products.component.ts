import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
})
export class ProductsComponent {
  services = [
    {
      tag: 'PHỔ BIẾN NHẤT',
      tagColor: 'tag-blue',
      icon: '👕',
      name: 'Giặt ủi cơ bản',
      desc: 'Giải pháp làm sạch hàng ngày cho quần áo thường nhật. Sử dụng nước làm mềm vải chuyên dụng, đảm bảo sạch khuẩn và hương thơm bền lâu.',
      price: '30k - 80k',
      unit: '/ lần giặt',
      link: 'Chọn dịch vụ',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      featured: false,
    },
    {
      tag: '',
      tagColor: '',
      icon: '👔',
      name: 'Giặt hấp/Giặt khô',
      desc: 'Dành cho Suit, vây lụa, và các chất liệu nhạy cảm cần quy trình không dùng nước để bảo vệ form dáng.',
      price: 'Từ 150.000 VNĐ',
      unit: '',
      link: 'Chọn dịch vụ',
      img: '',
      featured: false,
    },
    {
      tag: '',
      tagColor: '',
      icon: '🧹',
      name: 'Tẩy chuyên sâu',
      desc: 'Loại bỏ các vết bẩn cứng đầu như tương mực, dầu mỡ, vết đỏ bằng hóa chất organic an toàn cho da.',
      price: 'Liên hệ báo giá',
      unit: '',
      link: 'Chọn dịch vụ',
      img: '',
      featured: false,
    },
    {
      tag: 'PREMIUM CARE',
      tagColor: 'tag-orange',
      icon: '👜',
      name: 'Chăm sóc đồ da',
      desc: 'Quy trình dưỡng da, phục hồi màu sắc và làm sạch túi xách, giày da cao cấp bởi các chuyên gia thủ công.',
      price: 'Từ 300.000 VNĐ',
      unit: '',
      link: 'Chọn dịch vụ',
      img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
      featured: false,
    },
  ];

  steps = [
    { num: '01', title: 'Kiểm định & Phân loại', desc: 'Chuyên viên kiểm tra từng vết bẩn, chất liệu vải và phụ kiện (nút, khóa kéo) trước khi đưa vào quy trình làm sạch.' },
    { num: '02', title: 'Xử lý vết bẩn (Pre-spotting)', desc: 'Xử lý từng vết bẩn cứng đầu bằng dung dịch chuyên dụng tùy theo nguồn gốc vết bẩn (thức ăn, dầu cơ, vết cỏ).' },
    { num: '03', title: 'Làm sạch tinh khiết', desc: 'Sử dụng hệ thống máy giặt công nghệ Liquid Precision với nguồn nước đã qua xử lý làm mềm, bảo vệ cấu trúc tơi vải.' },
    { num: '04', title: 'Ủi hơi & Định hình', desc: 'Ủi bằng bàn ủi hơi nước công suất cao, giúp trang phục phẳng phiu và loại bỏ hoàn toàn vi khuẩn còn sót lại.' },
    { num: '05', title: 'Đóng gói & Kiểm tra cuối', desc: 'Sản phẩm được đóng gói trong bao bì eco-friendly và treo trên móc chuyên dụng để giữ form tốt nhất.' },
  ];
}
