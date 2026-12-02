import type { Product } from '../../types/product';

export const sortOptions = [
  { value: 'popular', label: 'Спершу популярні' },
  { value: 'newest', label: 'Спершу нові' },
  { value: 'price-asc', label: 'Спершу дешевші' },
  { value: 'price-desc', label: 'Спершу дорожчі' },
  { value: 'name', label: 'За назвою' },
] as const;

export type SortOption = (typeof sortOptions)[number]['value'];

export interface ProductFilters {
  search: string;
  categoryId?: string;
  inStockOnly: boolean;
}

const comparators: Record<SortOption, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.rating - a.rating,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'uk'),
};

export function isSortOption(value: string): value is SortOption {
  return sortOptions.some((option) => option.value === value);
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const query = filters.search.trim().toLocaleLowerCase('uk');

  return products.filter(
    (product) =>
      (!filters.categoryId || product.categoryId === filters.categoryId) &&
      (!filters.inStockOnly || product.inStock) &&
      (!query || matchesSearch(product, query)),
  );
}

function matchesSearch(product: Product, query: string): boolean {
  return `${product.name} ${product.description}`.toLocaleLowerCase('uk').includes(query);
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  return products.toSorted(comparators[sort]);
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
