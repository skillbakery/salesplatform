import { useState } from 'react';
import KpiTile from '../components/reports/KpiTile.tsx';
import TrendLineChart from '../components/charts/TrendLineChart.tsx';
import BarChartCard from '../components/charts/BarChartCard.tsx';
import RequestState from '../components/common/RequestState.tsx';
import { DataTable, type Column } from '../components/ui/index.ts';
import { useReportSummary, useSalesByCustomer, useSalesByPeriod, useTopProducts } from '../hooks/useReports.ts';
import { formatCurrency, formatDate } from '../utils/format.ts';
import type { Bucket, RankedCustomer } from '../types/reports.ts';

const RANGES = [
  { days: 30, label: 'Last 30 days' },
  { days: 90, label: 'Last 90 days' },
  { days: 180, label: 'Last 180 days' },
];

const customerColumns: Column<RankedCustomer>[] = [
  { key: 'rank', header: 'Rank' },
  { key: 'name', header: 'Customer' },
  { key: 'company', header: 'Company' },
  { key: 'orderCount', header: 'Orders' },
  { key: 'revenue', header: 'Revenue', render: (c) => formatCurrency(c.revenue) },
];

function ReportsPage() {
  const [days, setDays] = useState(90);
  const [bucket, setBucket] = useState<Bucket>('week');
  const summary = useReportSummary(days);
  const trend = useSalesByPeriod(days, bucket);
  const products = useTopProducts(days);
  const customers = useSalesByCustomer(days);

  return (
    <section className="reports" aria-labelledby="reports-title">
      <h1 id="reports-title">Reports</h1>

      <form className="report-filters" aria-label="Report filters" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="report-range">Date range</label>
        <select id="report-range" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          {RANGES.map((r) => <option key={r.days} value={r.days}>{r.label}</option>)}
        </select>
        <label htmlFor="report-bucket">Group revenue by</label>
        <select id="report-bucket" value={bucket} onChange={(e) => setBucket(e.target.value as Bucket)}>
          <option value="day">Day</option>
          <option value="week">Week</option>
          <option value="month">Month</option>
        </select>
      </form>

      <section aria-labelledby="kpi-heading">
        <h2 id="kpi-heading">Key figures</h2>
        <RequestState isLoading={summary.isPending} error={summary.error} onRetry={() => summary.refetch()} loadingText="Loading key figures...">
          {summary.data && (
            <div className="kpi-grid">
              <KpiTile label="Revenue" value={formatCurrency(summary.data.revenue)} />
              <KpiTile label="Orders" value={String(summary.data.orderCount)} />
              <KpiTile label="Active customers" value={String(summary.data.activeCustomers)} hint="bought at least once" />
              <KpiTile label="Average order value" value={formatCurrency(summary.data.averageOrderValue)} />
            </div>
          )}
        </RequestState>
      </section>

      <section aria-labelledby="charts-heading">
        <h2 id="charts-heading">Trends and rankings</h2>
        <div className="chart-grid">
          <RequestState isLoading={trend.isPending} error={trend.error} onRetry={() => trend.refetch()} loadingText="Loading revenue trend...">
            {trend.data && trend.data.length > 0 ? (
              <TrendLineChart title={`Revenue by ${bucket}`} data={trend.data} xKey="periodStart" yKey="revenue"
                formatX={(v) => formatDate(String(v))} formatY={formatCurrency} />
            ) : (
              <p className="empty-state">No sales in this range.</p>
            )}
          </RequestState>
          <RequestState isLoading={products.isPending} error={products.error} onRetry={() => products.refetch()} loadingText="Loading top products...">
            {products.data && products.data.length > 0 ? (
              <BarChartCard title="Top products by revenue" data={products.data} labelKey="name" valueKey="revenue"
                formatValue={formatCurrency} />
            ) : (
              <p className="empty-state">No products sold in this range.</p>
            )}
          </RequestState>
        </div>
      </section>

      <section aria-labelledby="customers-heading">
        <h2 id="customers-heading">Customers ranked by revenue</h2>
        <RequestState isLoading={customers.isPending} error={customers.error} onRetry={() => customers.refetch()} loadingText="Loading customer ranking...">
          <DataTable columns={customerColumns} rows={customers.data ?? []} getRowId={(c) => c.id} emptyText="No customer purchases in this range." />
        </RequestState>
      </section>
    </section>
  );
}

export default ReportsPage;
