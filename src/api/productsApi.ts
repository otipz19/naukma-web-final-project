import type { Product } from '../types/product';
import { getJson } from './httpClient';

export function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  return getJson<Product[]>('/products', signal);
}
