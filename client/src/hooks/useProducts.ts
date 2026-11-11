import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createProduct, deleteProduct, getProducts, updateProduct, type ProductInput } from '../services/productService.ts';

export const productKeys = { all: ['products'] as const };

export function useProducts() {
  return useQuery({ queryKey: productKeys.all, queryFn: getProducts });
}

export function useProductMutations() {
  const queryClient = useQueryClient();
  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: productKeys.all });
    await queryClient.invalidateQueries({ queryKey: ['reports'] });
  };
  return {
    create: useMutation({ mutationFn: createProduct, onSuccess: refresh }),
    update: useMutation({ mutationFn: ({ id, product }: { id: number; product: ProductInput }) => updateProduct(id, product), onSuccess: refresh }),
    remove: useMutation({ mutationFn: deleteProduct, onSuccess: refresh }),
  };
}
