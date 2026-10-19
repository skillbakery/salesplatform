import { useState } from 'react';
import { useNavigate } from 'react-router';
import CustomerForm, { EMPTY_CUSTOMER } from '../components/customers/CustomerForm.jsx';
import CustomerSection from '../components/dashboard/CustomerSection.jsx';
import { useCustomers } from '../hooks/useCustomers.js';

// The customers view: create, edit, remove, and jump to one customer's detail page.
function CustomersPage() {
  const { customers, removeCustomer } = useCustomers();
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  return (
    <>
      <h1>Customers</h1>
      <CustomerForm key={editing ? editing.id : 'new'} initialValues={editing ?? EMPTY_CUSTOMER}
        onDone={() => setEditing(null)} onCancel={() => setEditing(null)} />
      <CustomerSection
        customers={customers}
        onView={(id) => navigate(`/customers/${id}`)}
        onEdit={setEditing}
        onRemove={removeCustomer}
      />
    </>
  );
}

export default CustomersPage;
