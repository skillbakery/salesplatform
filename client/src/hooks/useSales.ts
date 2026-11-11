import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createSale, getSale, getSales } from '../services/saleService.ts';
import { productKeys } from './useProducts.ts';
import type { NewSale } from '../types/models.ts';

export const saleKeys = {
  all: ['sales'] as const,
  detail: (id: number) => ['sales', id] as const,
};

export function useSales() {
  return useQuery({ queryKey: saleKeys.all, queryFn: getSales });
}

export function useSale(id: number) {
  return useQuery({ queryKey: saleKeys.detail(id), queryFn: () => getSale(id), enabled: Number.isInteger(id) });
}

export function useCreateSale() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: NewSale) => createSale(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: saleKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all }); // stock changed
    },
  });
}
