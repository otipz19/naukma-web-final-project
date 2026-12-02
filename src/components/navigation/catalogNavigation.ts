import { useMatch } from 'react-router';
import { paths } from '../../app/paths';
import { useCategories } from '../../queries/useCategories';
import type { MenuLink } from './mainMenuItems';

export function useCatalogLinks(): MenuLink[] {
  const { data: categories = [] } = useCategories();

  return [
    { label: 'Усі товари', to: paths.catalog },
    ...categories.map((category) => ({ label: category.name, to: paths.category(category.id) })),
  ];
}

export function useIsCatalogSection(): boolean {
  return useMatch(`${paths.catalog}/*`) !== null;
}
