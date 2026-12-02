import { useQuery } from '@tanstack/react-query';
import type { Product } from '../types/product';
import { productsQueryOptions } from './useProducts';

export function useProductsById() {
  return useQuery({ ...productsQueryOptions, select: indexById });
}

function indexById(products: Product[]): Map<string, Product> {
  return new Map(products.map((product) => [product.id, product]));
}
