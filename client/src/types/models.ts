// The platform's core entities. Every layer of the client shares these shapes.

export type CustomerStatus = 'active' | 'inactive';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
}

// What a form submits: a customer before the system has given it an id.
export type CustomerInput = Omit<Customer, 'id'>;

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  active: boolean;
}

export interface SaleItem {
  id: number;
  saleId: number;
  productId: number;
  productName?: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Sale {
  id: number;
  customerId: number;
  customerName?: string;
  saleDate: string;
  total: number;
  itemCount?: number;
  items: SaleItem[];
}

export interface NewSale {
  customerId: number;
  items: { productId: number; quantity: number }[];
}

export type Role = 'admin' | 'sales';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export type Period = 'week' | 'month' | 'quarter';

// Days covered by each dashboard period.
export const PERIOD_DAYS: Record<Period, number> = { week: 7, month: 30, quarter: 90 };
