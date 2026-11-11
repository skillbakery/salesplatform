import { Link, useParams } from 'react-router';
import RequestState from '../components/common/RequestState.tsx';
import { DataTable, type Column } from '../components/ui/index.ts';
import { useSale } from '../hooks/useSales.ts';
import { formatCurrency, formatDate } from '../utils/format.ts';
import type { SaleItem } from '../types/models.ts';

const columns: Column<SaleItem>[] = [
  { key: 'sku', header: 'SKU' },
  { key: 'productName', header: 'Product' },
  { key: 'quantity', header: 'Qty' },
  { key: 'unitPrice', header: 'Unit price', render: (i) => formatCurrency(i.unitPrice) },
  { key: 'lineTotal', header: 'Line total', render: (i) => formatCurrency(i.lineTotal) },
];

// One sale: the header fields, then its line items.
function SaleDetailPage() {
  const { id } = useParams();
  const { data: sale, isPending, error, refetch } = useSale(Number(id));

  return (
    <>
      <p><Link to="/sales">Back to sales</Link></p>
      <RequestState isLoading={isPending} error={error} onRetry={() => refetch()} loadingText="Loading sale...">
        {sale && (
          <>
            <h1>Sale #{sale.id}</h1>
            <dl className="detail-list">
              <dt>Customer</dt><dd><Link to={`/customers/${sale.customerId}`}>{sale.customerName}</Link></dd>
              <dt>Date</dt><dd>{formatDate(sale.saleDate)}</dd>
              <dt>Total</dt><dd><strong>{formatCurrency(sale.total)}</strong></dd>
            </dl>
            <DataTable columns={columns} rows={sale.items} getRowId={(i) => i.id} />
          </>
        )}
      </RequestState>
    </>
  );
}

export default SaleDetailPage;
