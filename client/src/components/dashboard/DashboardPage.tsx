import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import SummaryCard from './SummaryCard.tsx';
import CustomerSection from './CustomerSection.tsx';
import DashboardFilters from './DashboardFilters.jsx';
import RequestState from '../common/RequestState.tsx';
import { useCustomers } from '../../hooks/useCustomers.ts';
import { useReportSummary } from '../../hooks/useReports.ts';
import { useAppDispatch, useAppSelector } from '../../store/hooks.ts';
import { selectFilters } from '../../store/selectors.ts';
import { setPeriod, setSearch } from '../../store/uiSlice.ts';
import { formatCurrency } from '../../utils/format.ts';
import { PERIOD_DAYS, type Period } from '../../types/models.ts';
import type { ReportSummary } from '../../types/reports.ts';

interface CardSpec {
  key: keyof ReportSummary;
  label: string;
  format: (value: number) => string | number;
}

// The headline cards now read the real summary report instead of sample figures.
const CARDS: CardSpec[] = [
  { key: 'revenue', label: 'Total sales', format: formatCurrency },
  { key: 'orderCount', label: 'Orders', format: (v) => v },
  { key: 'activeCustomers', label: 'Active customers', format: (v) => v },
  { key: 'productCount', label: 'Products', format: (v) => v },
];

function DashboardPage() {
  const filters = useAppSelector(selectFilters);
  const dispatch = useAppDispatch();
  const { customers, isLoading, error, refetch } = useCustomers();
  const summary = useReportSummary(PERIOD_DAYS[filters.period]);
  const figures = summary.data; // a local const keeps its narrowing inside callbacks
  const [selectedCard, setSelectedCard] = useState<keyof ReportSummary | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Dashboard (${customers.length} customers)`;
  }, [customers.length]);

  const term = filters.search.trim().toLowerCase();
  const visibleCustomers = customers.filter((c) =>
    [c.name, c.company, c.email].some((field) => field.toLowerCase().includes(term)),
  );

  return (
    <>
      <h1>Dashboard</h1>
      <DashboardFilters
        period={filters.period}
        search={filters.search}
        onPeriodChange={(period: Period) => dispatch(setPeriod(period))}
        onSearchChange={(search: string) => dispatch(setSearch(search))}
      />
      <RequestState isLoading={summary.isPending} error={summary.error} onRetry={() => summary.refetch()} loadingText="Loading figures...">
        <div className="summary-grid">
          {figures && CARDS.map((card) => (
            <SummaryCard key={card.key} label={card.label} value={card.format(figures[card.key])}
              selected={selectedCard === card.key} onSelect={() => setSelectedCard(card.key)} />
          ))}
        </div>
      </RequestState>
      <RequestState isLoading={isLoading} error={error} onRetry={() => refetch()} loadingText="Loading customers...">
        <CustomerSection customers={visibleCustomers} onView={(id: number) => navigate(`/customers/${id}`)} />
      </RequestState>
    </>
  );
}

export default DashboardPage;
