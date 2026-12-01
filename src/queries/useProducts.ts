import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/productsApi';
import { queryKeys } from './queryKeys';

export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: ({ signal }) => fetchProducts(signal),
  });
}
