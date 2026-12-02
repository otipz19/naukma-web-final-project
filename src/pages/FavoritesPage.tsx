import { Button, Title } from '@mantine/core';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { paths } from '../app/paths';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { LoadingState } from '../components/feedback/LoadingState';
import { ProductGrid } from '../components/products/ProductGrid';
import { useProductsById } from '../queries/useProductsById';
import { useFavoriteIds } from '../stores/favoritesStore';

export function FavoritesPage() {
  const products = useProductsById();
  const favoriteIds = useFavoriteIds();

  const favoriteProducts = useMemo(
    () => favoriteIds.flatMap((id) => products.data?.get(id) ?? []),
    [products.data, favoriteIds],
  );

  return (
    <>
      <Title order={1} mb="lg">
        Обране
      </Title>
      {products.isPending ? (
        <LoadingState />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => void products.refetch()} />
      ) : favoriteProducts.length === 0 ? (
        <EmptyState
          title="Тут поки порожньо"
          description="Натисніть на сердечко на картці товару, щоб додати його в обране."
          action={
            <Button component={Link} to={paths.catalog} variant="light">
              Перейти до каталогу
            </Button>
          }
        />
      ) : (
        <ProductGrid products={favoriteProducts} />
      )}
    </>
  );
}
