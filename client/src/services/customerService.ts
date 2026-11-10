import { request } from './apiClient.ts';
import type { Customer, CustomerInput } from '../types/models.ts';

// Live customer service. The mock is gone: every function is one HTTP call,
// and the signatures are exactly the ones the mock had in Lab 8.

export interface CustomerQuery {
  search?: string;
  status?: 'active' | 'inactive';
  sort?: string;
}

function toQueryString(query: CustomerQuery = {}): string {
  const params = new URLSearchParams();
  if (query.search) params.set('search', query.search);
  if (query.status) params.set('status', query.status);
  if (query.sort) params.set('sort', query.sort);
  const text = params.toString();
  return text ? `?${text}` : '';
}

export function getCustomers(query?: CustomerQuery): Promise<Customer[]> {
  return request<Customer[]>(`/customers${toQueryString(query)}`);
}

export function getCustomer(id: number): Promise<Customer> {
  return request<Customer>(`/customers/${id}`);
}

export function createCustomer(input: CustomerInput): Promise<Customer> {
  return request<Customer>('/customers', { method: 'POST', body: JSON.stringify(input) });
}

export function updateCustomer(id: number, input: CustomerInput): Promise<Customer> {
  return request<Customer>(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(input) });
}

export function deleteCustomer(id: number): Promise<void> {
  return request<void>(`/customers/${id}`, { method: 'DELETE' });
}

export function searchCustomers(term: string): Promise<Customer[]> {
  return getCustomers({ search: term });
}
