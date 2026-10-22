import { ApiError } from './apiClient.ts';
import { initialCustomers } from '../data/sampleData.ts';
import type { Customer, CustomerInput } from '../types/models.ts';

// ---------------------------------------------------------------------------
// customerService: every customer operation the UI can perform.
// For now each function is backed by a promise-based MOCK that behaves like
// the real API (delay, JSON copies, 404s). The comment above each function is
// the live call that replaces it in Lab 15 - the signatures will not change.
// ---------------------------------------------------------------------------

const MOCK_DELAY_MS = 500;
let mockTable: Customer[] = initialCustomers.map((c) => ({ ...c }));

// Simulate a network round trip. Logs one line per call - watch the console.
// Set localStorage 'mock:fail' to '1' to make every call fail with a 500.
function mockResponse<T>(method: string, path: string, produce: () => T): Promise<T> {
  console.info(`[mock api] ${method} ${path}`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (localStorage.getItem('mock:fail') === '1') {
        reject(new ApiError('The server is unavailable (simulated).', 500));
        return;
      }
      try {
        resolve(structuredClone(produce()));
      } catch (error) {
        reject(error);
      }
    }, MOCK_DELAY_MS);
  });
}

function findOrThrow(id: number): Customer {
  const found = mockTable.find((c) => c.id === id);
  if (!found) throw new ApiError(`Customer ${id} was not found.`, 404);
  return found;
}

// live: return request<Customer[]>('/customers');
export function getCustomers(): Promise<Customer[]> {
  return mockResponse('GET', '/customers', () => mockTable);
}

// live: return request<Customer>(`/customers/${id}`);
export function getCustomer(id: number): Promise<Customer> {
  return mockResponse('GET', `/customers/${id}`, () => findOrThrow(id));
}

// live: return request<Customer>('/customers', { method: 'POST', body: JSON.stringify(input) });
export function createCustomer(input: CustomerInput): Promise<Customer> {
  return mockResponse('POST', '/customers', () => {
    const created: Customer = { ...input, id: Math.max(0, ...mockTable.map((c) => c.id)) + 1 };
    mockTable = [...mockTable, created];
    return created;
  });
}

// live: return request<Customer>(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(input) });
export function updateCustomer(id: number, input: CustomerInput): Promise<Customer> {
  return mockResponse('PUT', `/customers/${id}`, () => {
    findOrThrow(id);
    const updated: Customer = { ...input, id };
    mockTable = mockTable.map((c) => (c.id === id ? updated : c));
    return updated;
  });
}

// live: return request<void>(`/customers/${id}`, { method: 'DELETE' });
export function deleteCustomer(id: number): Promise<void> {
  return mockResponse('DELETE', `/customers/${id}`, () => {
    findOrThrow(id);
    mockTable = mockTable.filter((c) => c.id !== id);
  });
}

// live: return request<Customer[]>(`/customers?search=${encodeURIComponent(term)}`);
export function searchCustomers(term: string): Promise<Customer[]> {
  const needle = term.trim().toLowerCase();
  return mockResponse('GET', `/customers?search=${encodeURIComponent(term)}`, () =>
    mockTable.filter((c) => [c.name, c.company, c.email].some((f) => f.toLowerCase().includes(needle))),
  );
}
