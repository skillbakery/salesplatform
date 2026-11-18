import { request } from './apiClient.ts';
import type { Bucket, PeriodPoint, RankedCustomer, RankedProduct, ReportSummary } from '../types/reports.ts';

export function getSummary(days: number): Promise<ReportSummary> {
  return request<ReportSummary>(`/reports/summary?days=${days}`);
}

export function getSalesByPeriod(days: number, bucket: Bucket): Promise<PeriodPoint[]> {
  return request<PeriodPoint[]>(`/reports/sales-by-period?days=${days}&bucket=${bucket}`);
}

export function getTopProducts(days: number, limit = 5): Promise<RankedProduct[]> {
  return request<RankedProduct[]>(`/reports/top-products?days=${days}&limit=${limit}`);
}

export function getSalesByCustomer(days: number, limit = 10): Promise<RankedCustomer[]> {
  return request<RankedCustomer[]>(`/reports/sales-by-customer?days=${days}&limit=${limit}`);
}
