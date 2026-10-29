import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomers,
  updateCustomer,
} from '../services/customerService.ts';
import { useAppDispatch } from '../store/hooks.ts';
import { enqueueNotification } from '../store/uiSlice.ts';
import type { Customer, CustomerInput } from '../types/models.ts';

// Query keys name each piece of cached server data.
export const customerKeys = {
  all: ['customers'] as const,
  detail: (id: number) => ['customers', id] as const,
};

// Server data from the query cache; notifications go to the store.
export function useCustomers() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const query = useQuery({ queryKey: customerKeys.all, queryFn: getCustomers });

  const refresh = () => queryClient.invalidateQueries({ queryKey: customerKeys.all });

  const createMutation = useMutation({
    mutationFn: (values: CustomerInput) => createCustomer(values),
    onSuccess: (created: Customer) => {
      refresh();
      dispatch(enqueueNotification(`Added ${created.name}.`));
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: number; values: CustomerInput }) => updateCustomer(id, values),
    onSuccess: (updated: Customer) => {
      refresh();
      dispatch(enqueueNotification(`Saved changes to ${updated.name}.`));
    },
  });

  const removeMutation = useMutation({
    mutationFn: (id: number) => deleteCustomer(id),
    onSuccess: () => {
      refresh();
      dispatch(enqueueNotification('Customer removed.', 'info'));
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
