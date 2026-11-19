import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ReportsPage from './ReportsPage.tsx';
import { renderWithProviders } from '../test/renderWithProviders.tsx';

vi.mock('../services/reportService.ts', () => ({
  getSummary: vi.fn().mockResolvedValue({
    revenue: 12500, orderCount: 20, activeCustomers: 6, averageOrderValue: 625, productCount: 10,
  }),
  getSalesByPeriod: vi.fn().mockResolvedValue([
    { periodStart: '2025-01-06T00:00:00Z', revenue: 4000, orderCount: 6 },
    { periodStart: '2025-01-13T00:00:00Z', revenue: 8500, orderCount: 14 },
  ]),
  getTopProducts: vi.fn().mockResolvedValue([
    { id: 1, name: 'Standing Desk', units: 10, revenue: 4990, rank: 1 },
    { id: 2, name: 'Ergonomic Chair', units: 8, revenue: 2316, rank: 2 },
  ]),
  getSalesByCustomer: vi.fn().mockResolvedValue([
    { id: 4, name: 'Ivan Petrov', company: 'Summit Gear', orderCount: 5, revenue: 3100, rank: 1 },
  ]),
}));

describe('ReportsPage', () => {
  it('shows the KPI tiles from the summary report', async () => {
    renderWithProviders(<ReportsPage />);
    expect(await screen.findByText('$12,500.00')).toBeInTheDocument();
    expect(screen.getByText('Average order value')).toBeInTheDocument();
  });

  it('gives each chart a text alternative that states its figures', async () => {
    renderWithProviders(<ReportsPage />);
    const productChart = await screen.findByRole('group', { name: 'Top products by revenue' });
    expect(productChart).toHaveAccessibleDescription(/Standing Desk, \$4,990\.00/);
  });

  it('labels every filter control', async () => {
    renderWithProviders(<ReportsPage />);
    expect(screen.getByLabelText('Date range')).toBeInTheDocument();
    expect(screen.getByLabelText('Group revenue by')).toBeInTheDocument();
  });
});
