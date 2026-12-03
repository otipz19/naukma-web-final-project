import { Button, Group, Title } from '@mantine/core';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { paths } from '../../app/paths';
import { useProducts } from '../../queries/useProducts';
import { EmptyState } from '../feedback/EmptyState';
import { ErrorState } from '../feedback/ErrorState';
import { LoadingState } from '../feedback/LoadingState';
import { ProductGrid } from '../products/ProductGrid';

export function FeaturedProducts() {
  const products = useProducts();

  const featuredProducts = useMemo(
    () => (products.data ?? []).filter((product) => product.featured),
    [products.data],
  );

  return (
    <section>
      <Group justify="space-between" mb="md">
        <Title order={2}>Популярні товари</Title>
        <Button component={Link} to={paths.catalog} variant="subtle">
          Увесь каталог
        </Button>
      </Group>
      {products.isPending ? (
        <LoadingState />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => void products.refetch()} />
      ) : featuredProducts.length === 0 ? (
        <EmptyState title="Добірка популярних товарів скоро з'явиться" />
      ) : (
        <ProductGrid products={featuredProducts} />
      )}
    </section>
  );
}
