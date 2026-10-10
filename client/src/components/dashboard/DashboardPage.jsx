import { useState } from "react";
import SummaryCard from "./SummaryCard.jsx";
import CustomerSection from "./CustomerSection.jsx";
import DashboardFilters from "./DashboardFilters.jsx";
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
  // Lab 3, Slide 49: temporary render diagnostic (remove in Slide 50).
  // console.log("render DashboardPage");

  const [period, setPeriod] = useState("month");
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  const summaryData = summaryByPeriod[period];
  const term = search.trim().toLowerCase();
  const visibleCustomers = initialCustomers.filter((c) =>
    [c.name, c.company, c.email].some((field) =>
      field.toLowerCase().includes(term),
    ),
  );

  return (
    <>
      <h1>Dashboard</h1>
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
      <CustomerSection customers={visibleCustomers} />
    </>
  );
}

export default DashboardPage;
