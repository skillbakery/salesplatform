import { useAppContext } from '../context/AppProvider.tsx';
import type { Customer, CustomerInput } from '../types/models.ts';

export interface UseCustomersResult {
  customers: Customer[];
  addCustomer: (values: CustomerInput) => Customer;
  updateCustomer: (id: number, values: CustomerInput) => void;
  removeCustomer: (id: number) => void;
}

// Custom hook: the only way components read or change customer records.
export function useCustomers(): UseCustomersResult {
  const { customers, setCustomers, notify } = useAppContext();

  function addCustomer(values: CustomerInput): Customer {
    const id = Math.max(0, ...customers.map((c) => c.id)) + 1;
    const created: Customer = { ...values, id };
    setCustomers((list) => [...list, created]);
    notify(`Added ${values.name}.`);
    return created;
  }

  function updateCustomer(id: number, values: CustomerInput): void {
    setCustomers((list) => list.map((c) => (c.id === id ? { ...values, id } : c)));
    notify(`Saved changes to ${values.name}.`);
  }

  function removeCustomer(id: number): void {
    const target = customers.find((c) => c.id === id);
    setCustomers((list) => list.filter((c) => c.id !== id));
    if (target) notify(`Removed ${target.name}.`, 'info');
  }

  return { customers, addCustomer, updateCustomer, removeCustomer };
}
