import { Select, SimpleGrid, Switch, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useLocation, useNavigate } from 'react-router';
import { useCatalogLinks } from '../navigation/catalogNavigation';
import styles from './CatalogToolbar.module.scss';
import { isSortOption, sortOptions, type SortOption } from './productListing';

interface CatalogToolbarProps {
  search: string;
  onSearchChange: (search: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  inStockOnly: boolean;
  onInStockOnlyChange: (inStockOnly: boolean) => void;
}

export function CatalogToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  inStockOnly,
  onInStockOnlyChange,
}: CatalogToolbarProps) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} mb="lg" className={styles.toolbar}>
      <TextInput
        label="Пошук"
        placeholder="Назва або опис"
        leftSection={<IconSearch size={16} />}
        value={search}
        onChange={(event) => onSearchChange(event.currentTarget.value)}
      />
      <CategorySelect />
      <Select
        label="Сортування"
        data={sortOptions}
        value={sort}
        allowDeselect={false}
        onChange={(value) => value && isSortOption(value) && onSortChange(value)}
      />
      <Switch
        label="Лише в наявності"
        checked={inStockOnly}
        onChange={(event) => onInStockOnlyChange(event.currentTarget.checked)}
        className={styles.switch}
      />
    </SimpleGrid>
  );
}

function CategorySelect() {
  const links = useCatalogLinks();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Select
      label="Категорія"
      data={links.map(({ label, to }) => ({ value: to, label }))}
      value={pathname}
      allowDeselect={false}
      onChange={(value) => value && void navigate(value)}
    />
  );
}
