import { AspectRatio, Badge, Card, Group, Image, Rating, Stack, Text } from '@mantine/core';
import type { Product } from '../../types/product';
import { formatPrice } from '../../utils/formatPrice';
import { AddToCartButton } from './AddToCartButton';
import { FavoriteButton } from './FavoriteButton';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card withBorder padding="md" h="100%">
      <Card.Section>
        <AspectRatio ratio={1}>
          <Image src={product.imageUrl} alt={product.name} fit="cover" loading="lazy" />
        </AspectRatio>
      </Card.Section>
      <Stack gap="xs" mt="md" flex={1}>
        <Group justify="space-between" align="flex-start" wrap="nowrap" gap="xs">
          <Text fw={700} lineClamp={2}>
            {product.name}
          </Text>
          <FavoriteButton productId={product.id} />
        </Group>
        <Text size="sm" c="dimmed" lineClamp={3}>
          {product.description}
        </Text>
        <Rating value={product.rating} fractions={10} readOnly size="sm" />
        <Group justify="space-between" mt="auto">
          <Text fw={700} fz="lg">
            {formatPrice(product.price)}
          </Text>
          {product.inStock ? (
            <AddToCartButton productId={product.id} />
          ) : (
            <Badge color="gray" variant="light">
              Немає в наявності
            </Badge>
          )}
        </Group>
      </Stack>
    </Card>
  );
}
