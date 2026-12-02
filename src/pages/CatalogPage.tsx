import { Text, Title } from '@mantine/core';
import { useParams } from 'react-router';

export function CatalogPage() {
  const { categoryId } = useParams();

  return (
    <>
      <Title order={1}>Каталог</Title>
      {categoryId && <Text>Категорія: {categoryId}</Text>}
    </>
  );
}
