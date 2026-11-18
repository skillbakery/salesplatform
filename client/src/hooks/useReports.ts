import { useQuery } from '@tanstack/react-query';
import * as reportService from '../services/reportService.ts';
import type { Bucket } from '../types/reports.ts';

// Each report is its own cached query, keyed by the options that change it.
export function useReportSummary(days: number) {
  return useQuery({ queryKey: ['reports', 'summary', days], queryFn: () => reportService.getSummary(days) });
}

export function useSalesByPeriod(days: number, bucket: Bucket) {
  return useQuery({
    queryKey: ['reports', 'by-period', days, bucket],
    queryFn: () => reportService.getSalesByPeriod(days, bucket),
  });
}

export function useTopProducts(days: number) {
  return useQuery({ queryKey: ['reports', 'top-products', days], queryFn: () => reportService.getTopProducts(days) });
}

export function useSalesByCustomer(days: number) {
  return useQuery({
    queryKey: ['reports', 'by-customer', days],
    queryFn: () => reportService.getSalesByCustomer(days),
  });
}
