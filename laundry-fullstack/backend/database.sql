-- =============================================
-- LUMIERE LAUNDRY - DATABASE MYSQL
-- =============================================
--cd D:\Project01\laundry-fullstack\backend> node server.js//npm install
--cd D:\Project01\laundry-fullstack\frontend> ng serve --open
--localhost:4200/admin
--  <img src="assets/pictures/anh1.png" alt="Lumiere Facility" />

CREATE DATABASE IF NOT EXISTS laundry_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE laundry_db;

-- =============================================
-- TẠO BẢNG
-- =============================================

CREATE TABLE IF NOT EXISTS customers (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  phone      VARCHAR(20)  NOT NULL,
  address    VARCHAR(200),
  email      VARCHAR(100),
  note       TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS prices (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  price      DECIMAL(10,0) NOT NULL,
  unit       VARCHAR(20)   NOT NULL,
  category   VARCHAR(50)   NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id          VARCHAR(20) PRIMARY KEY,
  customer_id INT NOT NULL,
  due_date    DATE NOT NULL,
  status      ENUM('new','washing','done','delivered','cancelled') DEFAULT 'new',
  total       DECIMAL(10,0) NOT NULL DEFAULT 0,
  note        TEXT,
  created_at  DATE DEFAULT (CURRENT_DATE),
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS order_services (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(20) NOT NULL,
  price_id INT         NOT NULL,
  qty      INT         NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (price_id) REFERENCES prices(id)
);

-- =============================================
-- KHÁCH HÀNG (15 người)
-- =============================================

INSERT IGNORE INTO customers (name, phone, address, email, note) VALUES
('Nguyễn Thị Lan',    '0901234567', '12 Lê Lợi, Q.1, HCM',                  'lan@gmail.com',      'VIP'),
('Trần Văn Minh',     '0912345678', '45 Nguyễn Huệ, Q.1, HCM',              'minh@gmail.com',     NULL),
('Phạm Thị Hoa',      '0923456789', '78 Hai Bà Trưng, Q.3, HCM',            'hoa@gmail.com',      NULL),
('Lê Văn Nam',        '0934567890', '20 Đinh Tiên Hoàng, Q.Bình Thạnh',     NULL,                 'Dị ứng nước xả'),
('Hoàng Thị Thu',     '0945678901', '5 Pasteur, Q.3, HCM',                   'thu@gmail.com',      NULL),
('Vũ Minh Tuấn',      '0956789012', '33 Nguyễn Đình Chiểu, Q.3, HCM',       'tuan@gmail.com',     'VIP'),
('Đặng Thị Mai',      '0967890123', '88 Cách Mạng Tháng 8, Q.10, HCM',      'mai@gmail.com',      NULL),
('Bùi Quốc Hùng',    '0978901234', '14 Lý Tự Trọng, Q.1, HCM',             'hung@gmail.com',     'Chỉ giặt khô'),
('Ngô Thị Phương',    '0989012345', '52 Trần Hưng Đạo, Q.5, HCM',           'phuong@yahoo.com',   NULL),
('Đinh Văn Khoa',     '0990123456', '7 Võ Thị Sáu, Q.3, HCM',              'khoa@gmail.com',     'VIP'),
('Lý Thị Hồng',      '0901122334', '101 Điện Biên Phủ, Q.Bình Thạnh',      'hong@gmail.com',     NULL),
('Trịnh Minh Đức',    '0912233445', '29 Lê Văn Sỹ, Q.Tân Bình, HCM',       'duc@gmail.com',      NULL),
('Cao Thị Yến',       '0923344556', '66 Hoàng Diệu, Q.4, HCM',              'yen@gmail.com',      'Có bé nhỏ - dùng nước xả dịu'),
('Phan Văn Long',     '0934455667', '18 Ngô Quyền, Q.10, HCM',              'long@gmail.com',     NULL),
('Hồ Ngọc Ánh',      '0945566778', '40 Bà Huyện Thanh Quan, Q.3, HCM',     'anh@gmail.com',      'VIP - thanh toán cuối tháng');

-- =============================================
-- BẢNG GIÁ DỊCH VỤ (16 dịch vụ)
-- =============================================

INSERT IGNORE INTO prices (name, price, unit, category) VALUES
-- Giặt & Sấy
('Giặt sấy thường',       45000,  'kg',   'Giặt & Sấy'),
('Giặt sấy nhanh',        60000,  'kg',   'Giặt & Sấy'),
('Giặt sấy express 6h',   80000,  'kg',   'Giặt & Sấy'),
('Giặt riêng đồ trẻ em',  55000,  'kg',   'Giặt & Sấy'),
-- Giặt khô
('Giặt khô vest',          75000,  'cái',  'Giặt khô'),
('Giặt khô áo khoác',      85000,  'cái',  'Giặt khô'),
('Giặt khô váy đầm',       90000,  'cái',  'Giặt khô'),
('Giặt khô áo dài',        70000,  'cái',  'Giặt khô'),
-- Ủi
('Ủi thường',              15000,  'cái',  'Ủi'),
('Ủi hơi nước cao cấp',    25000,  'cái',  'Ủi'),
('Ủi vest/áo khoác',       35000,  'cái',  'Ủi'),
-- Giặt đặc biệt
('Giặt chăn đơn',          80000,  'cái',  'Giặt đặc biệt'),
('Giặt chăn đôi',         120000,  'cái',  'Giặt đặc biệt'),
('Giặt gối',               30000,  'cái',  'Giặt đặc biệt'),
('Giặt rèm cửa (mét)',     40000,  'm²',   'Giặt đặc biệt'),
('Vệ sinh giày sneaker',   80000,  'đôi',  'Giặt đặc biệt');

-- =============================================
-- ĐƠN HÀNG (20 đơn)
-- =============================================

INSERT IGNORE INTO orders (id, customer_id, due_date, status, total, note, created_at) VALUES
('DH001', 1,  '2025-01-25', 'delivered', 135000,  'Giặt nhanh',             '2025-01-24'),
('DH002', 2,  '2025-01-26', 'delivered',  95000,  '',                        '2025-01-25'),
('DH003', 3,  '2025-01-27', 'delivered',  75000,  'Áo vest cẩn thận',       '2025-01-25'),
('DH004', 4,  '2025-01-28', 'delivered', 225000,  '',                        '2025-01-23'),
('DH005', 5,  '2025-01-29', 'delivered', 120000,  '',                        '2025-01-25'),
('DH006', 6,  '2025-02-05', 'delivered', 180000,  'KH VIP - ưu tiên',       '2025-02-03'),
('DH007', 7,  '2025-02-10', 'delivered', 270000,  'Chăn + gối',             '2025-02-08'),
('DH008', 8,  '2025-02-15', 'delivered', 160000,  'Chỉ giặt khô',           '2025-02-13'),
('DH009', 9,  '2025-02-20', 'delivered', 200000,  '',                        '2025-02-18'),
('DH010', 10, '2025-02-25', 'delivered', 315000,  'KH VIP',                 '2025-02-23'),
('DH011', 11, '2025-03-05', 'delivered', 145000,  '',                        '2025-03-03'),
('DH012', 12, '2025-03-10', 'delivered', 255000,  'Rèm cửa phòng khách',    '2025-03-08'),
('DH013', 13, '2025-03-15', 'delivered', 110000,  'Đồ trẻ em - nước xả dịu','2025-03-13'),
('DH014', 14, '2025-03-20', 'done',      190000,  '',                        '2025-03-18'),
('DH015', 15, '2025-03-25', 'done',      340000,  'KH VIP - thanh toán sau','2025-03-23'),
('DH016', 1,  '2025-04-02', 'done',      160000,  'Lần 2 tháng này',        '2025-03-31'),
('DH017', 3,  '2025-04-05', 'washing',   235000,  'Có áo dài',              '2025-04-03'),
('DH018', 6,  '2025-04-06', 'washing',   280000,  'KH VIP - giao sớm',      '2025-04-04'),
('DH019', 10, '2025-04-07', 'new',       175000,  'KH VIP',                 '2025-04-05'),
('DH020', 15, '2025-04-08', 'new',       420000,  'Đơn lớn - chăn + rèm',  '2025-04-05');

-- =============================================
-- CHI TIẾT ĐƠN HÀNG
-- =============================================

INSERT IGNORE INTO order_services (order_id, price_id, qty) VALUES
-- DH001: giặt sấy nhanh 2kg + ủi 1 cái
('DH001', 2, 2), ('DH001', 9, 1),
-- DH002: giặt sấy thường 2kg + áo khoác giặt khô
('DH002', 1, 2), ('DH002', 6, 1),
-- DH003: vest giặt khô
('DH003', 5, 1),
-- DH004: giặt sấy thường 5kg
('DH004', 1, 5),
-- DH005: giặt sấy nhanh 2kg
('DH005', 2, 2),
-- DH006: giặt sấy nhanh 3kg
('DH006', 2, 3),
-- DH007: chăn đôi + 2 gối
('DH007', 13, 2), ('DH007', 14, 3),
-- DH008: vest + áo khoác giặt khô
('DH008', 5, 1), ('DH008', 6, 1),
-- DH009: giặt sấy express 2kg + ủi hơi nước
('DH009', 3, 2), ('DH009', 10, 4),
-- DH010: giặt sấy nhanh 3kg + vest + ủi vest
('DH010', 2, 3), ('DH010', 5, 1), ('DH010', 11, 1),
-- DH011: giặt sấy thường 3kg + ủi thường
('DH011', 1, 3), ('DH011', 9, 2),
-- DH012: rèm cửa 5m²  + chăn đơn
('DH012', 15, 5), ('DH012', 12, 1),
-- DH013: đồ trẻ em 2kg
('DH013', 4, 2),
-- DH014: giặt sấy nhanh 2kg + áo dài giặt khô + ủi hơi nước
('DH014', 2, 2), ('DH014', 8, 1), ('DH014', 10, 2),
-- DH015: chăn đôi 2 cái + gối 4 cái + giặt sấy 2kg
('DH015', 13, 2), ('DH015', 14, 4), ('DH015', 1, 2),
-- DH016: giặt sấy express 2kg
('DH016', 3, 2),
-- DH017: áo dài 2 cái + váy đầm 1 cái + ủi hơi nước 3 cái
('DH017', 8, 2), ('DH017', 7, 1), ('DH017', 10, 3),
-- DH018: giặt sấy nhanh 3kg + vest 1 cái + ủi vest 1 cái
('DH018', 2, 3), ('DH018', 5, 1), ('DH018', 11, 1),
-- DH019: giặt sấy express 2kg + giày sneaker 1 đôi
('DH019', 3, 1), ('DH019', 16, 1),
-- DH020: chăn đôi 2 cái + rèm 5m² + giặt sấy thường 3kg
('DH020', 13, 2), ('DH020', 15, 5), ('DH020', 1, 3);