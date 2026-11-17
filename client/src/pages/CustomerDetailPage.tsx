import { Link, useNavigate, useParams } from 'react-router';
import RequestState from '../components/common/RequestState.tsx';
import { Button } from '../components/ui/index.ts';
import { useCustomer, useCustomers } from '../hooks/useCustomers.ts';
import { useAuth } from '../context/AuthProvider.tsx';

function CustomerDetailPage() {
  const { id } = useParams();
  const customerId = Number(id);
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { data: customer, isPending, error, refetch } = useCustomer(customerId);
  const { removeCustomer } = useCustomers();

  const handleRemove = () => {
    removeCustomer(customerId);
    navigate('/customers');
  };

  return (
    <>
      <p><Link to="/customers">Back to customers</Link></p>
      <RequestState isLoading={isPending} error={error} onRetry={() => refetch()} loadingText="Loading customer...">
        {customer && (
          <>
            <h1>{customer.name}</h1>
            <dl className="detail-list">
              <dt>Email</dt><dd>{customer.email}</dd>
              <dt>Phone</dt><dd>{customer.phone || 'Not recorded'}</dd>
              <dt>Company</dt><dd>{customer.company || 'Not recorded'}</dd>
              <dt>Status</dt><dd className={`status status--${customer.status}`}>{customer.status}</dd>
            </dl>
            {isAdmin && <Button variant="danger" onClick={handleRemove}>Remove customer</Button>}
          </>
        )}
      </RequestState>
    </>
  );
}

export default CustomerDetailPage;
