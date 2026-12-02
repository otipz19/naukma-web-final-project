import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import { CatalogMenuItem } from './CatalogMenuItem';
import styles from './MainMenu.module.scss';

interface MainMenuProps {
  id: string;
  isOpen: boolean;
  onNavigate: () => void;
}

export function MainMenu({ id, isOpen, onNavigate }: MainMenuProps) {
  return (
    <nav id={id} className={styles.menu} data-open={isOpen} aria-label="Головне меню">
      <ul className={styles.list}>
        <MenuLinkItem to={paths.home} end onNavigate={onNavigate}>
          Головна
        </MenuLinkItem>
        <CatalogMenuItem onNavigate={onNavigate} />
        <MenuLinkItem to={paths.about} onNavigate={onNavigate}>
          Про нас
        </MenuLinkItem>
        <MenuLinkItem to={paths.contacts} onNavigate={onNavigate}>
          Контакти
        </MenuLinkItem>
      </ul>
    </nav>
  );
}

interface MenuLinkItemProps {
  to: string;
  end?: boolean;
  onNavigate: () => void;
  children: ReactNode;
}

function MenuLinkItem({ to, end, onNavigate, children }: MenuLinkItemProps) {
  return (
    <li className={styles.item}>
      <NavLink to={to} end={end} className={styles.link} onClick={onNavigate}>
        {children}
      </NavLink>
    </li>
  );
}
