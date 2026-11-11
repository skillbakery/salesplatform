import { request } from './apiClient.ts';
import type { NewSale, Sale } from '../types/models.ts';

export function getSales(): Promise<Sale[]> {
  return request<Sale[]>('/sales');
}

export function getSale(id: number): Promise<Sale> {
  return request<Sale>(`/sales/${id}`);
}

// The whole order travels as ONE structured payload, validated by the server as a whole.
export function createSale(payload: NewSale): Promise<Sale> {
  return request<Sale>('/sales', { method: 'POST', body: JSON.stringify(payload) });
}
