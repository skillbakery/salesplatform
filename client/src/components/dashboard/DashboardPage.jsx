import SummaryCard from './SummaryCard.jsx';
import CustomerSection from './CustomerSection.jsx';

// DashboardPage composes the dashboard from smaller components.
function DashboardPage() {
  return (
    <>
      <h1>Dashboard</h1>
      <div className="summary-grid">
        <SummaryCard />
        <SummaryCard />
        <SummaryCard />
        <SummaryCard />
      </div>
      <CustomerSection />
    </>
  );
}

export default DashboardPage;
