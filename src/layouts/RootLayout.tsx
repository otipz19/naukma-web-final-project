import { NavLink, Outlet } from 'react-router';
import { paths } from '../app/paths';

const temporaryLinks = [
  { to: paths.home, label: 'Головна' },
  { to: paths.catalog, label: 'Каталог' },
  { to: paths.category('ceramics'), label: 'Кераміка' },
  { to: paths.product('4'), label: 'Товар 4' },
  { to: paths.favorites, label: 'Обране' },
  { to: paths.cart, label: 'Кошик' },
  { to: paths.about, label: 'Про нас' },
  { to: paths.contacts, label: 'Контакти' },
  { to: '/no-such-page', label: '404' },
];

export function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <ul>
            {temporaryLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
