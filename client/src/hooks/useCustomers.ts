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

export const customerKeys = {
  all: ['customers'] as const,
  detail: (id: number) => ['customers', id] as const,
};

export function useCustomers() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const query = useQuery({ queryKey: customerKeys.all, queryFn: () => getCustomers() });

  // After any change, mark every customer query stale so lists and detail views refetch.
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
    onError: (error: Error) => {
      dispatch(enqueueNotification(`Could not remove customer: ${error.message}`, 'error'));
    },
  });

  return {
    customers: query.data ?? [],
    isLoading: query.isPending,
    error: query.error,
    refetch: query.refetch,
    addCustomer: (values: CustomerInput) => createMutation.mutateAsync(values),
    updateCustomer: (id: number, values: CustomerInput) => updateMutation.mutateAsync({ id, values }),
    removeCustomer: (id: number) => removeMutation.mutate(id),
    isSaving: createMutation.isPending || updateMutation.isPending,
  };
}

export function useCustomer(id: number) {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isInteger(id),
  });
}
