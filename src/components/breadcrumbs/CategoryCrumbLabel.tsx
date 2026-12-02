import { useParams } from 'react-router';
import { useCategories } from '../../queries/useCategories';

export function CategoryCrumbLabel() {
  const { categoryId } = useParams();
  const { data: categories } = useCategories();
  const category = categories?.find(({ id }) => id === categoryId);

  return category?.name ?? '…';
}
