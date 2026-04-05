# Lumiere Laundry – Full Stack Angular Project

> Liquid Precision in Every Thread

## Cấu trúc dự án

```
laundry-fullstack/
├── backend/                  ← Node.js + Express + MySQL
│   ├── server.js
│   ├── database.sql
│   └── package.json
└── frontend/                 ← Angular 17
    └── src/app/components/
        ├── home/             ← Trang chủ (/)
        ├── products/         ← Sản phẩm (/products)
        ├── about/            ← Giới thiệu (/about)
        ├── contact/          ← Liên hệ (/contact)
        ├── public-nav/       ← Navbar
        ├── public-footer/    ← Footer
        ├── admin-layout/     ← Admin shell + sidebar
        ├── admin-dashboard/  ← /admin/dashboard
        ├── admin-orders/     ← /admin/orders
        ├── admin-customers/  ← /admin/customers
        ├── admin-services/   ← /admin/services
        ├── admin-reports/    ← /admin/reports
        └── admin-settings/   ← /admin/settings
```

## Cài đặt & Chạy

### Backend
```bash
mysql -u root -p < backend/database.sql
cd backend && npm install
# Sửa password MySQL trong server.js dòng ~15
npm start   # API: http://localhost:3000
```

### Frontend
```bash
cd frontend && npm install
npm start   # App: http://localhost:4200
```

## Các trang

| URL | Trang |
|-----|-------|
| `/` | Trang chủ |
| `/products` | Sản phẩm & Bảng giá |
| `/about` | Giới thiệu |
| `/contact` | Liên hệ |
| `/admin/dashboard` | Admin Dashboard |
| `/admin/orders` | Quản lý đơn hàng |
| `/admin/customers` | Quản lý khách hàng |
| `/admin/services` | Dịch vụ & Giá |
| `/admin/reports` | Báo cáo |
| `/admin/settings` | Cài đặt |
