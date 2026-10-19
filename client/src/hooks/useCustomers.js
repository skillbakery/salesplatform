import { useAppContext } from '../context/AppProvider.jsx';

// Custom hook: the only way components read or change customer records.
// Callers get values and operations - never the raw setter.
export function useCustomers() {
  const { customers, setCustomers, notify } = useAppContext();

  function addCustomer(values) {
    const id = Math.max(0, ...customers.map((c) => c.id)) + 1;
    const created = { ...values, id };
    setCustomers((list) => [...list, created]);
    notify(`Added ${values.name}.`);
    return created;
  }

  function updateCustomer(id, values) {
    setCustomers((list) => list.map((c) => (c.id === id ? { ...values, id } : c)));
    notify(`Saved changes to ${values.name}.`);
  }

  function removeCustomer(id) {
    const target = customers.find((c) => c.id === id);
    setCustomers((list) => list.filter((c) => c.id !== id));
    if (target) notify(`Removed ${target.name}.`, 'info');
  }

  return { customers, addCustomer, updateCustomer, removeCustomer };
}
