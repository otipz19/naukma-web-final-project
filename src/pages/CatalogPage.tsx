import { Title } from '@mantine/core';
import { useDeferredValue, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { CatalogResults } from '../components/catalog/CatalogResults';
import { CatalogToolbar } from '../components/catalog/CatalogToolbar';
import {
  filterProducts,
  sortProducts,
  type SortOption,
} from '../components/catalog/productListing';
import { ErrorState } from '../components/feedback/ErrorState';
import { LoadingState } from '../components/feedback/LoadingState';
import { usePageResetOn } from '../hooks/usePageResetOn';
import { useCategories } from '../queries/useCategories';
import { useProducts } from '../queries/useProducts';
import { NotFoundPage } from './NotFoundPage';

export function CatalogPage() {
  const { categoryId } = useParams();
  const { data: categories } = useCategories();
  const products = useProducts();

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);
  const deferredSearch = useDeferredValue(search);
  const [page, setPage] = usePageResetOn(`${categoryId}|${deferredSearch}|${sort}|${inStockOnly}`);

  const visibleProducts = useMemo(
    () =>
      sortProducts(
        filterProducts(products.data ?? [], { search: deferredSearch, categoryId, inStockOnly }),
        sort,
      ),
    [products.data, deferredSearch, categoryId, inStockOnly, sort],
  );

  const category = categories?.find(({ id }) => id === categoryId);

  if (categoryId && categories && !category) {
    return <NotFoundPage />;
  }

  const resetFilters = () => {
    setSearch('');
    setInStockOnly(false);
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Title order={1} mb="lg">
        {categoryId ? category?.name : 'Усі товари'}
      </Title>
      <CatalogToolbar
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
        inStockOnly={inStockOnly}
        onInStockOnlyChange={setInStockOnly}
      />
      {products.isPending ? (
        <LoadingState />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => void products.refetch()} />
      ) : (
        <CatalogResults
          products={visibleProducts}
          page={page}
          onPageChange={changePage}
          onResetFilters={resetFilters}
        />
      )}
    </>
  );
}
