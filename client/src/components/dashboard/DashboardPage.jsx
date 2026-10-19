import { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard.jsx";
import CustomerSection from "./CustomerSection.jsx";
import DashboardFilters from "./DashboardFilters.jsx";
import CustomerForm, { EMPTY_CUSTOMER } from "../customers/CustomerForm.jsx";
import { summaryByPeriod, initialCustomers } from "../../data/sampleData.js";

import { useCustomers } from "../../hooks/useCustomers.js";
import { useAppContext } from "../../context/AppProvider.jsx";

const CARDS = [
  {
    key: "totalSales",
    label: "Total sales",
    format: (v) => `$${v.toLocaleString()}`,
  },
  { key: "orderCount", label: "Orders", format: (v) => v },
  { key: "customerCount", label: "Customers", format: (v) => v },
  { key: "productCount", label: "Products", format: (v) => v },
];

function DashboardPage() {
  const { filters, setFilters } = useAppContext();
  const { customers, removeCustomer } = useCustomers();
  const [selectedCard, setSelectedCard] = useState(null);

  const [editing, setEditing] = useState(null);
  const [banner, setBanner] = useState("");

  // Side effect: keep the browser tab title in step with the customer count.
  useEffect(() => {
    document.title = `Dashboard (${customers.length} customers)`;
  }, [customers.length]);

  function handleSave(values) {
    if (editing) {
      setCustomers((list) =>
        list.map((c) =>
          c.id === editing.id ? { ...values, id: editing.id } : c,
        ),
      );
      setBanner(`Saved changes to ${values.name}.`);
      setEditing(null);
    } else {
      const nextId = Math.max(0, ...customers.map((c) => c.id)) + 1;
      setCustomers((list) => [...list, { ...values, id: nextId }]);
      setBanner(`Added ${values.name}.`);
    }
  }

  const summaryData = {
    ...summaryByPeriod[filters.period],
    customerCount: customers.length,
  };
  const term = filters.search.trim().toLowerCase();
  const visibleCustomers = customers.filter((c) =>
    [c.name, c.company, c.email].some((field) =>
      field.toLowerCase().includes(term),
    ),
  );
  return (
    <>
      <h1>Dashboard</h1>
      {banner && (
        <p className="alert alert--success" role="status">
          {banner}
        </p>
      )}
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
      <CustomerForm
        key={editing ? editing.id : "new"}
        initialValues={editing ?? EMPTY_CUSTOMER}
        onDone={() => setEditing(null)}
        onCancel={() => setEditing(null)}
      />
      <CustomerSection
        customers={visibleCustomers}
        onEdit={setEditing}
        onRemove={removeCustomer}
      />
    </>
  );
}

export default DashboardPage;
