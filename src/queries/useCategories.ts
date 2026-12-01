import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../api/categoriesApi';
import { queryKeys } from './queryKeys';

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => fetchCategories(signal),
  });
}
