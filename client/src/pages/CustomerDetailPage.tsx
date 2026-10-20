import { Link, useNavigate, useParams } from 'react-router';
import { useCustomers } from '../hooks/useCustomers.ts';

// useParams() returns strings (or undefined) - the compiler forces the Number() conversion.
function CustomerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { customers, removeCustomer } = useCustomers();
  const customer = customers.find((c) => c.id === Number(id));

  if (!customer) {
    return (
      <>
        <h1>Customer not found</h1>
        <p>No customer has the id {id}. <Link to="/customers">Back to customers</Link></p>
      </>
    );
  }

  const customerId = customer.id;
  const handleRemove = () => {
    removeCustomer(customerId);
    navigate('/customers');
  };

  return (
    <>
      <p><Link to="/customers">Back to customers</Link></p>
      <h1>{customer.name}</h1>
      <dl className="detail-list">
        <dt>Email</dt><dd>{customer.email}</dd>
        <dt>Phone</dt><dd>{customer.phone || 'Not recorded'}</dd>
        <dt>Company</dt><dd>{customer.company || 'Not recorded'}</dd>
        <dt>Status</dt><dd className={`status status--${customer.status}`}>{customer.status}</dd>
      </dl>
      <button type="button" onClick={handleRemove}>Remove customer</button>
    </>
  );
}

export default CustomerDetailPage;
