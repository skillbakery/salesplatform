import { request } from './apiClient.ts';
import type { Product } from '../types/models.ts';

export function getProducts(): Promise<Product[]> {
  return request<Product[]>('/products');
}

export type ProductInput = Omit<Product, 'id'>;
export function createProduct(product: ProductInput): Promise<Product> {
  return request<Product>('/products', { method: 'POST', body: JSON.stringify(product) });
}
export function updateProduct(id: number, product: ProductInput): Promise<Product> {
  return request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(product) });
}
export function deleteProduct(id: number): Promise<void> {
  return request<void>(`/products/${id}`, { method: 'DELETE' });
}
