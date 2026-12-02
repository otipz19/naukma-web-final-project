import { useParams } from 'react-router';
import { useProduct } from '../../queries/useProduct';

export function ProductCrumbLabel() {
  const { productId = '' } = useParams();
  const { data: product } = useProduct(productId);

  return product?.name ?? '…';
}
