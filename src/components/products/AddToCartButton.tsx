import { Button } from '@mantine/core';
import { IconCheck, IconShoppingCartPlus } from '@tabler/icons-react';
import { Link } from 'react-router';
import { paths } from '../../app/paths';
import { useAddToCart, useIsInCart } from '../../stores/cartStore';

interface AddToCartButtonProps {
  productId: string;
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const isInCart = useIsInCart(productId);
  const addToCart = useAddToCart();

  if (isInCart) {
    return (
      <Button
        component={Link}
        to={paths.cart}
        variant="light"
        size="xs"
        leftSection={<IconCheck size={16} />}
      >
        У кошику
      </Button>
    );
  }

  return (
    <Button
      size="xs"
      leftSection={<IconShoppingCartPlus size={16} />}
      onClick={() => addToCart(productId)}
    >
      До кошика
    </Button>
  );
}
