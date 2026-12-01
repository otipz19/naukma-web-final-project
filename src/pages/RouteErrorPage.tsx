import { Link, useRouteError } from 'react-router';
import { paths } from '../app/paths';

export function RouteErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <section>
      <h1>Щось пішло не так</h1>
      <p>Спробуйте оновити сторінку. Якщо помилка повториться, поверніться пізніше.</p>
      <Link to={paths.home}>На головну</Link>
    </section>
  );
}
