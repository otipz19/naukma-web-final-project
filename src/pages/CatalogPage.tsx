import { useParams } from 'react-router';

export function CatalogPage() {
  const { categoryId } = useParams();

  return (
    <>
      <h1>Каталог</h1>
      {categoryId && <p>Категорія: {categoryId}</p>}
    </>
  );
}
