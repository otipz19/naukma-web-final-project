import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';
import { paths } from '../app/paths';
import styles from './RootLayout.module.scss';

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
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={paths.home} className={styles.brand}>
            Калина
          </Link>
          <nav className={styles.temporaryNav}>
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
        </div>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
