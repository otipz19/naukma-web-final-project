import { ActionIcon, Group, Image, NumberInput, Paper, Stack, Text } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import { useRemoveFromCart, useSetCartQuantity } from '../../stores/cartStore';
import type { Product } from '../../types/product';
import { formatPrice } from '../../utils/formatPrice';

const MAX_QUANTITY = 99;

interface CartItemRowProps {
  product: Product;
  quantity: number;
}

export function CartItemRow({ product, quantity }: CartItemRowProps) {
  const setQuantity = useSetCartQuantity();
  const removeFromCart = useRemoveFromCart();

  return (
    <Paper withBorder p="sm">
      <Group wrap="nowrap" align="flex-start">
        <Image src={product.imageUrl} alt={product.name} w={80} h={80} radius="sm" fit="cover" />
        <Stack gap={4} flex={1} miw={0}>
          <Text fw={700} lineClamp={2}>
            {product.name}
          </Text>
          <Text size="sm" c="dimmed">
            {formatPrice(product.price)} / шт.
          </Text>
          <Group justify="space-between" mt="xs">
            <NumberInput
              aria-label={`Кількість: ${product.name}`}
              value={quantity}
              min={1}
              max={MAX_QUANTITY}
              clampBehavior="strict"
              allowDecimal={false}
              allowNegative={false}
              w={90}
              onChange={(value) => typeof value === 'number' && setQuantity(product.id, value)}
            />
            <Group gap="xs" wrap="nowrap">
              <Text fw={700}>{formatPrice(product.price * quantity)}</Text>
              <ActionIcon
                variant="subtle"
                color="red"
                aria-label={`Видалити з кошика: ${product.name}`}
                onClick={() => removeFromCart(product.id)}
              >
                <IconTrash size={18} />
              </ActionIcon>
            </Group>
          </Group>
        </Stack>
      </Group>
    </Paper>
  );
}
