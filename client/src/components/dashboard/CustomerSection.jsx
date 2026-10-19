// CustomerSection renders whatever list it is given - filtering happens upstream.
// Each action button appears only when its handler is supplied.
function CustomerSection({ customers, onView, onEdit, onRemove }) {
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
