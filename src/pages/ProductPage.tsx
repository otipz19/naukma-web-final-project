import { useParams } from 'react-router';

export function ProductPage() {
  const { productId } = useParams();

  return <h1>Товар {productId}</h1>;
}
