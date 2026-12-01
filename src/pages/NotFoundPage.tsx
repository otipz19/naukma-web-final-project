import { Link } from 'react-router';
import { paths } from '../app/paths';

export function NotFoundPage() {
  return (
    <section>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, її було видалено або адресу введено з помилкою.</p>
      <Link to={paths.home}>На головну</Link>
    </section>
  );
}
