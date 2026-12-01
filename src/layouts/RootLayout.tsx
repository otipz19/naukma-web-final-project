import { Outlet, ScrollRestoration } from 'react-router';
import { SiteHeader } from '../components/header/SiteHeader';
import styles from './RootLayout.module.scss';

export function RootLayout() {
  return (
    <div className={styles.layout}>
      <SiteHeader />
      <main className={styles.content}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
