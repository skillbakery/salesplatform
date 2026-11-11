import { Navigate, Route, Routes } from 'react-router';
import AppLayout from '../components/layout/AppLayout.jsx';
import DashboardPage from '../components/dashboard/DashboardPage.tsx';
import CustomersPage from '../pages/CustomersPage.tsx';
import CustomerDetailPage from '../pages/CustomerDetailPage.tsx';
import ProductsPage from '../pages/ProductsPage.tsx';
import SalesPage from '../pages/SalesPage.tsx';
import SaleDetailPage from '../pages/SaleDetailPage.tsx';
import ReportsPage from '../pages/ReportsPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

// Every page renders inside AppLayout, so the frame is drawn once.
function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="customers/:id" element={<CustomerDetailPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="sales" element={<SalesPage />} />
        <Route path="sales/:id" element={<SaleDetailPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
