import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import SaleForm from '../components/sales/SaleForm.tsx';
import RequestState from '../components/common/RequestState.tsx';
import { Button, DataTable, Modal, type Column } from '../components/ui/index.ts';
import { useSales } from '../hooks/useSales.ts';
import { formatCurrency, formatDate } from '../utils/format.ts';
import type { Sale } from '../types/models.ts';

function SalesPage() {
  const { data: sales = [], isPending, error, refetch } = useSales();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const columns: Column<Sale>[] = [
    { key: 'id', header: 'Sale', render: (s) => <Link to={`/sales/${s.id}`}>#{s.id}</Link> },
    { key: 'saleDate', header: 'Date', render: (s) => formatDate(s.saleDate) },
    { key: 'customerName', header: 'Customer' },
    { key: 'itemCount', header: 'Lines' },
    { key: 'total', header: 'Total', render: (s) => formatCurrency(s.total) },
  ];

  return (
    <>
      <div className="page-header">
        <h1>Sales</h1>
        <Button variant="primary" onClick={() => setOpen(true)}>New sale</Button>
      </div>
      <RequestState isLoading={isPending} error={error} onRetry={() => refetch()} loadingText="Loading sales...">
        <DataTable columns={columns} rows={sales} getRowId={(s) => s.id} emptyText="No sales recorded yet." />
      </RequestState>
      <Modal title="New sale" open={open} onClose={() => setOpen(false)}>
        <SaleForm onCreated={(sale) => { setOpen(false); navigate(`/sales/${sale.id}`); }} />
      </Modal>
    </>
  );
}

export default SalesPage;
