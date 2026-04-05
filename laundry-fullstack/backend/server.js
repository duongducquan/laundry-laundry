const express = require('express');
const mysql   = require('mysql2/promise');
const cors    = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// =============================================
// CẤU HÌNH KẾT NỐI MYSQL
// Sửa user/password/database theo máy của bạn
// =============================================
// Lưu ý: Nếu bạn dùng XAMPP, password mặc định thường là '' (rỗng) và user là 'root'
const dbConfig = {
  host:     'localhost',
  user:     'root',
  password: '',      // ← đổi thành password MySQL của bạn
  database: 'laundry_db',
  waitForConnections: true,
  connectionLimit:    10,
};

let pool;
(async () => {
  try {
    pool = mysql.createPool(dbConfig);
    const conn = await pool.getConnection();
    console.log('✅ Kết nối MySQL thành công!');
    conn.release();
  } catch (err) {
    console.error('❌ Lỗi kết nối MySQL:', err.message);
    console.error('→ Kiểm tra lại host/user/password/database trong server.js');
  }
})();

// =============================================
// CUSTOMERS API
// =============================================

// GET /api/customers - lấy tất cả khách hàng
app.get('/api/customers', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM customers ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/customers - thêm khách hàng
app.post('/api/customers', async (req, res) => {
  const { name, phone, address, email, note } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Thiếu name hoặc phone' });
  try {
    const [result] = await pool.query(
      'INSERT INTO customers (name, phone, address, email, note) VALUES (?, ?, ?, ?, ?)',
      [name, phone, address || null, email || null, note || null]
    );
    const [rows] = await pool.query('SELECT * FROM customers WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT /api/customers/:id - cập nhật khách hàng
app.put('/api/customers/:id', async (req, res) => {
  const { name, phone, address, email, note } = req.body;
  try {
    await pool.query(
      'UPDATE customers SET name=?, phone=?, address=?, email=?, note=? WHERE id=?',
      [name, phone, address || null, email || null, note || null, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM customers WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE /api/customers/:id - xóa khách hàng
app.delete('/api/customers/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM customers WHERE id = ?', [req.params.id]);
    res.json({ message: 'Đã xoá khách hàng' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =============================================
// PRICES API
// =============================================

app.get('/api/prices', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM prices ORDER BY category, name');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/prices', async (req, res) => {
  const { name, price, unit, category } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Thiếu thông tin' });
  try {
    const [result] = await pool.query(
      'INSERT INTO prices (name, price, unit, category) VALUES (?, ?, ?, ?)',
      [name, price, unit, category]
    );
    const [rows] = await pool.query('SELECT * FROM prices WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/prices/:id', async (req, res) => {
  const { name, price, unit, category } = req.body;
  try {
    await pool.query(
      'UPDATE prices SET name=?, price=?, unit=?, category=? WHERE id=?',
      [name, price, unit, category, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM prices WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/prices/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM prices WHERE id = ?', [req.params.id]);
    res.json({ message: 'Đã xoá dịch vụ' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =============================================
// ORDERS API
// =============================================

// GET /api/orders - lấy tất cả đơn hàng kèm chi tiết dịch vụ
app.get('/api/orders', async (req, res) => {
  try {
    const [orders] = await pool.query(`
      SELECT o.*, c.name as customer_name, c.phone as customer_phone
      FROM orders o
      JOIN customers c ON o.customer_id = c.id
      ORDER BY o.created_at DESC, o.id DESC
    `);
    const [services] = await pool.query('SELECT * FROM order_services');

    const result = orders.map(o => ({
      id:         o.id,
      customerId: o.customer_id,
      dueDate:    o.due_date ? o.due_date.toISOString().slice(0,10) : '',
      status:     o.status,
      total:      Number(o.total),
      note:       o.note || '',
      createdAt:  o.created_at ? o.created_at.toISOString().slice(0,10) : '',
      services:   services.filter(s => s.order_id === o.id).map(s => ({
        priceId: s.price_id, qty: s.qty
      }))
    }));
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/orders - tạo đơn hàng mới
app.post('/api/orders', async (req, res) => {
  const { customerId, services, dueDate, status, total, note } = req.body;
  if (!customerId || !services?.length) return res.status(400).json({ error: 'Thiếu thông tin đơn hàng' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Tạo mã đơn hàng tự động
    const [countRow] = await conn.query('SELECT COUNT(*) as cnt FROM orders');
    const orderId = 'DH' + String(countRow[0].cnt + 1).padStart(3, '0');

    await conn.query(
      'INSERT INTO orders (id, customer_id, due_date, status, total, note, created_at) VALUES (?,?,?,?,?,?,CURDATE())',
      [orderId, customerId, dueDate, status || 'new', total, note || null]
    );

    for (const svc of services) {
      await conn.query(
        'INSERT INTO order_services (order_id, price_id, qty) VALUES (?,?,?)',
        [orderId, svc.priceId, svc.qty]
      );
    }

    await conn.commit();
    res.status(201).json({ id: orderId, message: 'Tạo đơn hàng thành công' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

// PUT /api/orders/:id/status - cập nhật trạng thái đơn hàng
app.put('/api/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  try {
    await pool.query('UPDATE orders SET status=? WHERE id=?', [status, req.params.id]);
    res.json({ message: 'Cập nhật trạng thái thành công' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE /api/orders/:id - xóa đơn hàng
app.delete('/api/orders/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM orders WHERE id = ?', [req.params.id]);
    res.json({ message: 'Đã xoá đơn hàng' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =============================================
// DASHBOARD API - thống kê tổng hợp
// =============================================
app.get('/api/dashboard', async (req, res) => {
  try {
    const [[{ totalRevenue }]] = await pool.query('SELECT COALESCE(SUM(total),0) as totalRevenue FROM orders');
    const [[{ totalOrders }]]  = await pool.query('SELECT COUNT(*) as totalOrders FROM orders');
    const [[{ processing }]]   = await pool.query("SELECT COUNT(*) as processing FROM orders WHERE status IN ('new','washing')");
    const [[{ totalCustomers }]] = await pool.query('SELECT COUNT(*) as totalCustomers FROM customers');
    res.json({ totalRevenue: Number(totalRevenue), totalOrders, processing, totalCustomers });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =============================================
// KHỞI ĐỘNG SERVER
// =============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/customers`);
  console.log(`📡 API: http://localhost:${PORT}/api/orders`);
  console.log(`📡 API: http://localhost:${PORT}/api/prices`);
});
