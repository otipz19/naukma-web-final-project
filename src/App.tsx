import { useCategories } from './queries/useCategories';

export function App() {
  const { data: categories, isPending, isError, error } = useCategories();

  if (isPending) {
    return <p>Завантаження…</p>;
  }

  if (isError) {
    return <p>Помилка: {error.message}</p>;
  }

  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>{category.name}</li>
      ))}
    </ul>
  );
}
