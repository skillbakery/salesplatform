export interface ReportSummary {
  revenue: number;
  orderCount: number;
  activeCustomers: number;
  averageOrderValue: number;
  productCount: number;
}

export interface PeriodPoint {
  periodStart: string;
  revenue: number;
  orderCount: number;
}

export interface RankedProduct {
  id: number;
  name: string;
  units: number;
  revenue: number;
  rank: number;
}

export interface RankedCustomer {
  id: number;
  name: string;
  company: string;
  orderCount: number;
  revenue: number;
  rank: number;
}

export type Bucket = 'day' | 'week' | 'month';
