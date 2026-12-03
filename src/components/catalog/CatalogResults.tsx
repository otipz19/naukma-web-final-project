import { Button, Group, Pagination, Stack, Text, useMatches } from '@mantine/core';
import type { Product } from '../../types/product';
import { EmptyState } from '../feedback/EmptyState';
import { ProductGrid } from '../products/ProductGrid';
import { paginate } from './productListing';

const PAGE_SIZE = 8;

interface CatalogResultsProps {
  products: Product[];
  page: number;
  onPageChange: (page: number) => void;
  onResetFilters: () => void;
}

export function CatalogResults({
  products,
  page,
  onPageChange,
  onResetFilters,
}: CatalogResultsProps) {
  const paginationSiblings = useMatches({ base: 0, sm: 1 });
  const paginationSize = useMatches({ base: 'sm', sm: 'md' });

  if (products.length === 0) {
    return (
      <EmptyState
        title="Нічого не знайдено"
        description="Спробуйте змінити пошуковий запит або фільтри."
        action={
          <Button variant="light" onClick={onResetFilters}>
            Скинути фільтри
          </Button>
        }
      />
    );
  }

  const totalPages = Math.ceil(products.length / PAGE_SIZE);

  return (
    <Stack gap="lg">
      <Text size="sm" c="dimmed">
        Знайдено товарів: {products.length}
      </Text>
      <ProductGrid products={paginate(products, page, PAGE_SIZE)} />
      {totalPages > 1 && (
        <Group justify="center">
          <Pagination
            total={totalPages}
            value={page}
            onChange={onPageChange}
            siblings={paginationSiblings}
            size={paginationSize}
          />
        </Group>
      )}
    </Stack>
  );
}
