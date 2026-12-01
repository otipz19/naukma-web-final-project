import { useQuery } from '@tanstack/react-query';
import { fetchProduct } from '../api/productsApi';
import { queryKeys } from './queryKeys';

export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: ({ signal }) => fetchProduct(id, signal),
  });
}
