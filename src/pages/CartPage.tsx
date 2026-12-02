import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { paths } from '../app/paths';
import { CartItemRow } from '../components/cart/CartItemRow';
import { OrderForm } from '../components/cart/OrderForm';
import { OrderSuccess } from '../components/cart/OrderSuccess';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { LoadingState } from '../components/feedback/LoadingState';
import { useCreateOrder } from '../queries/useCreateOrder';
import { useProductsById } from '../queries/useProductsById';
import { useCartItems, useClearCart } from '../stores/cartStore';
import type { OrderCustomer } from '../types/order';
import { formatPrice } from '../utils/formatPrice';

export function CartPage() {
  return (
    <>
      <Title order={1} mb="lg">
        Кошик
      </Title>
      <CartContent />
    </>
  );
}

function CartContent() {
  const products = useProductsById();
  const items = useCartItems();
  const clearCart = useClearCart();
  const createOrder = useCreateOrder();

  const lines = useMemo(
    () =>
      items.flatMap(({ productId, quantity }) => {
        const product = products.data?.get(productId);
        return product ? [{ product, quantity }] : [];
      }),
    [items, products.data],
  );

  if (createOrder.isSuccess) {
    return <OrderSuccess orderId={createOrder.data.id} />;
  }

  if (products.isPending) {
    return <LoadingState />;
  }

  if (products.isError) {
    return <ErrorState error={products.error} onRetry={() => void products.refetch()} />;
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        title="Кошик порожній"
        description="Додайте товари з каталогу, щоб оформити замовлення."
        action={
          <Button component={Link} to={paths.catalog} variant="light">
            Перейти до каталогу
          </Button>
        }
      />
    );
  }

  const total = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  const placeOrder = (customer: OrderCustomer) => {
    const orderItems = lines.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
    }));

    createOrder.mutate(
      { customer, items: orderItems, total, createdAt: new Date().toISOString() },
      { onSuccess: clearCart },
    );
  };

  return (
    <Stack>
      {lines.map(({ product, quantity }) => (
        <CartItemRow key={product.id} product={product} quantity={quantity} />
      ))}
      <Group justify="flex-end">
        <Text fz="xl" fw={700}>
          Разом: {formatPrice(total)}
        </Text>
      </Group>
      <OrderForm
        isSubmitting={createOrder.isPending}
        submitError={createOrder.error}
        onSubmit={placeOrder}
      />
    </Stack>
  );
}
