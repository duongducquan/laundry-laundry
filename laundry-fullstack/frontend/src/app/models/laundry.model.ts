export interface Customer {
  id: number;
  name: string;
  phone: string;
  address?: string;
  email?: string;
  note?: string;
}

export interface OrderService {
  priceId: number;
  qty: number;
}

export interface Order {
  id: string;
  customerId: number;
  services: OrderService[];
  dueDate: string;
  status: 'new' | 'washing' | 'done' | 'delivered' | 'cancelled';
  total: number;
  note?: string;
  createdAt: string;
}

export interface Price {
  id: number;
  name: string;
  price: number;
  unit: string;
  category: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  processing: number;
  totalCustomers: number;
}
