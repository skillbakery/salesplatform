// CustomerSection renders whatever list it is given - filtering happens upstream.
function CustomerSection({ customers, onEdit }) {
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
              <button type="button" onClick={() => onEdit(customer)}>Edit</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CustomerSection;
