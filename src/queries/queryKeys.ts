export const queryKeys = {
  categories: ['categories'] as const,
  products: ['products'] as const,
  product: (id: string) => ['products', id] as const,
};
