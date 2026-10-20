import type { Customer } from '../../types/models.ts';

// Migrated because the compiler flagged it: inferred from plain JavaScript, every
// destructured prop looked REQUIRED, so the dashboard (which passes only onView)
// failed to compile. Optional props say what the component really accepts.
interface CustomerSectionProps {
  customers: Customer[];
  onView?: (id: number) => void;
  onEdit?: (customer: Customer) => void;
  onRemove?: (id: number) => void;
}

function CustomerSection({ customers, onView, onEdit, onRemove }: CustomerSectionProps) {
  return (
    <section className="customer-section">
      <h2>Customers ({customers.length})</h2>
      {customers.length === 0 ? (
        <p className="empty-state">No results</p>
      ) : (
        <ul className="customer-list">
          {customers.map((customer) => (
            <li key={customer.id} className="customer-list__item">
              <strong>{customer.name}</strong>
              <span>{customer.company}</span>
              <span className={`status status--${customer.status}`}>{customer.status}</span>
              <span className="row-actions">
                {onView && <button type="button" onClick={() => onView(customer.id)}>View</button>}
                {onEdit && <button type="button" onClick={() => onEdit(customer)}>Edit</button>}
                {onRemove && <button type="button" onClick={() => onRemove(customer.id)}>Remove</button>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CustomerSection;
