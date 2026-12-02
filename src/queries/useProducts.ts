import { queryOptions, useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/productsApi';
import { queryKeys } from './queryKeys';

export const productsQueryOptions = queryOptions({
  queryKey: queryKeys.products,
  queryFn: ({ signal }) => fetchProducts(signal),
});

export function useProducts() {
  return useQuery(productsQueryOptions);
}
