export interface Medicine {
  id: string;
  name: string;
  company: string;
  price: number;
  stock: number;
  expiryDate: string;
  dosage?: string;
  batch?: string;
  createdAt?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  customerId: string;
  medicineId: string;
  quantity: number;
  totalPrice: number;
  orderDate: string;
}

export interface DashboardStats {
  totalMedicines: number;
  totalCustomers: number;
  totalSales: number;
  totalProfit: number;
  lowStockCount: number;
  expiringCount: number;
}