import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import SummaryCard from './SummaryCard.jsx';
import CustomerSection from './CustomerSection.jsx';
import DashboardFilters from './DashboardFilters.jsx';
import { summaryByPeriod } from '../../data/sampleData.js';
import { useAppContext } from '../../context/AppProvider.jsx';
import { useCustomers } from '../../hooks/useCustomers.js';

const CARDS = [
  { key: 'totalSales', label: 'Total sales', format: (v) => `$${v.toLocaleString()}` },
  { key: 'orderCount', label: 'Orders', format: (v) => v },
  { key: 'customerCount', label: 'Customers', format: (v) => v },
  { key: 'productCount', label: 'Products', format: (v) => v },
];

function DashboardPage() {
  const { filters, setFilters } = useAppContext();
  const { customers } = useCustomers();
  const [selectedCard, setSelectedCard] = useState(null);
  const navigate = useNavigate();

  // Side effect: keep the browser tab title in step with the customer count.
  useEffect(() => {
    document.title = `Dashboard (${customers.length} customers)`;
  }, [customers.length]);

  const summaryData = { ...summaryByPeriod[filters.period], customerCount: customers.length };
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
        onPeriodChange={(period) => setFilters((f) => ({ ...f, period }))}
        onSearchChange={(search) => setFilters((f) => ({ ...f, search }))}
      />
      <div className="summary-grid">
        {CARDS.map((card) => (
          <SummaryCard
            key={card.key}
            label={card.label}
            value={card.format(summaryData[card.key])}
            selected={selectedCard === card.key}
            onSelect={() => setSelectedCard(card.key)}
          />
        ))}
      </div>
      <CustomerSection customers={visibleCustomers} onView={(id) => navigate(`/customers/${id}`)} />
    </>
  );
}

export default DashboardPage;
