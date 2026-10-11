import { useState } from "react";
import SummaryCard from "./SummaryCard.jsx";
import CustomerSection from "./CustomerSection.jsx";
import DashboardFilters from "./DashboardFilters.jsx";
import CustomerForm, { EMPTY_CUSTOMER } from "../customers/CustomerForm.jsx";
import { summaryByPeriod, initialCustomers } from "../../data/sampleData.js";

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
  const [period, setPeriod] = useState("month");
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [customers, setCustomers] = useState(initialCustomers);
  const [editing, setEditing] = useState(null);
  const [banner, setBanner] = useState("");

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
    ...summaryByPeriod[period],
    customerCount: customers.length,
  };
  const term = search.trim().toLowerCase();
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
        period={period}
        search={search}
        onPeriodChange={setPeriod}
        onSearchChange={setSearch}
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
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
      <CustomerSection
        customers={visibleCustomers}
        onEdit={(c) => {
          setEditing(c);
          setBanner("");
        }}
      />
    </>
  );
}

export default DashboardPage;
