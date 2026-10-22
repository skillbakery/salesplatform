import { useState } from 'react';
import { useNavigate } from 'react-router';
import CustomerForm, { EMPTY_CUSTOMER } from '../components/customers/CustomerForm.tsx';
import CustomerSection from '../components/dashboard/CustomerSection.tsx';
import RequestState from '../components/common/RequestState.tsx';
import { useCustomers } from '../hooks/useCustomers.ts';
import type { Customer } from '../types/models.ts';

/* ---------------------------------------------------------------------------
   HAND-WRITTEN VERSION (kept for comparison - this is what the query replaced)

   const [customers, setCustomers] = useState<Customer[]>([]);
   const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
   const [error, setError] = useState<Error | null>(null);

   useEffect(() => {
     let cancelled = false;              // ignore a reply that arrives after unmount
     setStatus('loading');
     getCustomers()
       .then((data) => { if (!cancelled) { setCustomers(data); setStatus('success'); } })
       .catch((err) => { if (!cancelled) { setError(err); setStatus('error'); } });
     return () => { cancelled = true; };
   }, []);                               // runs on every visit: no cache, no sharing

   Every page that needed customers repeated this, and every visit re-fetched.
--------------------------------------------------------------------------- */

function CustomersPage() {
  const { customers, isLoading, error, refetch, removeCustomer } = useCustomers();
  const [editing, setEditing] = useState<Customer | null>(null);
  const navigate = useNavigate();

  return (
    <>
      <h1>Customers</h1>
      <CustomerForm key={editing ? editing.id : 'new'} initialValues={editing ?? EMPTY_CUSTOMER}
        onDone={() => setEditing(null)} onCancel={() => setEditing(null)} />
      <RequestState isLoading={isLoading} error={error} onRetry={() => refetch()} loadingText="Loading customers...">
        <CustomerSection
          customers={customers}
          onView={(id: number) => navigate(`/customers/${id}`)}
          onEdit={setEditing}
          onRemove={removeCustomer}
        />
      </RequestState>
    </>
  );
}

export default CustomersPage;
