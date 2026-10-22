import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomers,
  updateCustomer,
} from '../services/customerService.ts';
import { useAppContext } from '../context/AppProvider.tsx';
import type { Customer, CustomerInput } from '../types/models.ts';

// Query keys name each piece of cached server data.
export const customerKeys = {
  all: ['customers'] as const,
  detail: (id: number) => ['customers', id] as const,
};

// The hook keeps the same shape it had in Lab 5, but the data now comes from
// the query cache: fetched once, shared by every component, refreshed after a change.
export function useCustomers() {
  const queryClient = useQueryClient();
  const { notify } = useAppContext();
  const query = useQuery({ queryKey: customerKeys.all, queryFn: getCustomers });

  const refresh = () => queryClient.invalidateQueries({ queryKey: customerKeys.all });

  const createMutation = useMutation({
    mutationFn: (values: CustomerInput) => createCustomer(values),
    onSuccess: (created: Customer) => {
      refresh();
      notify(`Added ${created.name}.`);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: number; values: CustomerInput }) => updateCustomer(id, values),
    onSuccess: (updated: Customer) => {
      refresh();
      notify(`Saved changes to ${updated.name}.`);
    },
  });

  const removeMutation = useMutation({
    mutationFn: (id: number) => deleteCustomer(id),
    onSuccess: () => {
      refresh();
      notify('Customer removed.', 'info');
    },
  });

  return {
    customers: query.data ?? [],
    isLoading: query.isPending,
    error: query.error,
    refetch: query.refetch,
    addCustomer: (values: CustomerInput) => createMutation.mutateAsync(values),
    updateCustomer: (id: number, values: CustomerInput) => updateMutation.mutateAsync({ id, values }),
    removeCustomer: (id: number) => removeMutation.mutateAsync(id),
    isSaving: createMutation.isPending || updateMutation.isPending,
  };
}

// One customer, cached under its own key.
export function useCustomer(id: number) {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isInteger(id),
  });
}
