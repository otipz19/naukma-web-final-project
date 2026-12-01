import type { Category } from '../types/category';
import { getJson } from './httpClient';

export function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  return getJson<Category[]>('/categories', signal);
}
