import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { paths } from '../app/paths';
import { CartItemRow } from '../components/cart/CartItemRow';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { LoadingState } from '../components/feedback/LoadingState';
import { useProductsById } from '../queries/useProductsById';
import { useCartItems } from '../stores/cartStore';
import { formatPrice } from '../utils/formatPrice';

export function CartPage() {
  const products = useProductsById();
  const items = useCartItems();

  const lines = useMemo(
    () =>
      items.flatMap(({ productId, quantity }) => {
        const product = products.data?.get(productId);
        return product ? [{ product, quantity }] : [];
      }),
    [items, products.data],
  );

  const total = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  return (
    <>
      <Title order={1} mb="lg">
        Кошик
      </Title>
      {products.isPending ? (
        <LoadingState />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => void products.refetch()} />
      ) : lines.length === 0 ? (
        <EmptyState
          title="Кошик порожній"
          description="Додайте товари з каталогу, щоб оформити замовлення."
          action={
            <Button component={Link} to={paths.catalog} variant="light">
              Перейти до каталогу
            </Button>
          }
        />
      ) : (
        <Stack>
          {lines.map(({ product, quantity }) => (
            <CartItemRow key={product.id} product={product} quantity={quantity} />
          ))}
          <Group justify="flex-end">
            <Text fz="xl" fw={700}>
              Разом: {formatPrice(total)}
            </Text>
          </Group>
        </Stack>
      )}
    </>
  );
}
