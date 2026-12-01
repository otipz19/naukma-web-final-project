import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import { CatalogMenuItem } from './CatalogMenuItem';
import styles from './MainMenu.module.scss';

export function MainMenu() {
  return (
    <nav aria-label="Головне меню">
      <ul className={styles.list}>
        <MenuLinkItem to={paths.home} end>
          Головна
        </MenuLinkItem>
        <CatalogMenuItem />
        <MenuLinkItem to={paths.about}>Про нас</MenuLinkItem>
        <MenuLinkItem to={paths.contacts}>Контакти</MenuLinkItem>
      </ul>
    </nav>
  );
}

interface MenuLinkItemProps {
  to: string;
  end?: boolean;
  children: ReactNode;
}

function MenuLinkItem({ to, end, children }: MenuLinkItemProps) {
  return (
    <li className={styles.item}>
      <NavLink to={to} end={end} className={styles.link}>
        {children}
      </NavLink>
    </li>
  );
}
