import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function ProductPage() {
  const { productId } = useParams();

  return <Title order={1}>Товар {productId}</Title>;
}
