import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import SummaryCard from './SummaryCard.tsx';
import CustomerSection from './CustomerSection.tsx';
import DashboardFilters from './DashboardFilters.jsx';
import RequestState from '../common/RequestState.tsx';
import { summaryByPeriod } from '../../data/sampleData.ts';
import { useCustomers } from '../../hooks/useCustomers.ts';
import { useAppDispatch, useAppSelector } from '../../store/hooks.ts';
import { selectFilters } from '../../store/selectors.ts';
import { setPeriod, setSearch } from '../../store/uiSlice.ts';
import type { Period, SummaryData } from '../../types/models.ts';

interface CardSpec {
  key: keyof SummaryData;
  label: string;
  format: (value: number) => string | number;
}

const CARDS: CardSpec[] = [
  { key: 'totalSales', label: 'Total sales', format: (v) => `$${v.toLocaleString()}` },
  { key: 'orderCount', label: 'Orders', format: (v) => v },
  { key: 'customerCount', label: 'Customers', format: (v) => v },
  { key: 'productCount', label: 'Products', format: (v) => v },
];

function DashboardPage() {
  const filters = useAppSelector(selectFilters);
  const dispatch = useAppDispatch();
  const { customers, isLoading, error, refetch } = useCustomers();
  const [selectedCard, setSelectedCard] = useState<keyof SummaryData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Dashboard (${customers.length} customers)`;
  }, [customers.length]);

  const summaryData: SummaryData = { ...summaryByPeriod[filters.period], customerCount: customers.length };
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
      <div className="summary-grid">
        {CARDS.map((card) => (
          <SummaryCard key={card.key} label={card.label} value={card.format(summaryData[card.key])}
            selected={selectedCard === card.key} onSelect={() => setSelectedCard(card.key)} />
        ))}
      </div>
      <RequestState isLoading={isLoading} error={error} onRetry={() => refetch()} loadingText="Loading customers...">
        <CustomerSection customers={visibleCustomers} onView={(id: number) => navigate(`/customers/${id}`)} />
      </RequestState>
    </>
  );
}

export default DashboardPage;
