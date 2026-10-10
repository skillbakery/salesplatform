import { useState } from "react";
import SummaryCard from "./SummaryCard.jsx";
import CustomerSection from "./CustomerSection.jsx";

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
  const SummaryData = summaryByPeriod.month;
  return (
    <>
      <h1>Dashboard</h1>

      <div className="summary-grid">
        {CARDS.map((card) => (
          <SummaryCard
            key={card.key}
            label={card.label}
            value={card.format(SummaryData[card.key])}
          />
        ))}
      </div>
      <CustomerSection customers={initialCustomers} />
    </>
  );
}

export default DashboardPage;
