import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import { CartIcon, HeartIcon } from '../icons/icons';
import styles from './HeaderActions.module.scss';

interface HeaderActionsProps {
  onNavigate: () => void;
}

export function HeaderActions({ onNavigate }: HeaderActionsProps) {
  return (
    <ul className={styles.actions}>
      <li>
        <ActionLink
          to={paths.favorites}
          icon={<HeartIcon />}
          label="Обране"
          onNavigate={onNavigate}
        />
      </li>
      <li>
        <ActionLink to={paths.cart} icon={<CartIcon />} label="Кошик" onNavigate={onNavigate} />
      </li>
    </ul>
  );
}

interface ActionLinkProps {
  to: string;
  icon: ReactNode;
  label: string;
  onNavigate: () => void;
}

function ActionLink({ to, icon, label, onNavigate }: ActionLinkProps) {
  return (
    <NavLink to={to} className={styles.action} aria-label={label} onClick={onNavigate}>
      {icon}
      <span className={styles.label}>{label}</span>
    </NavLink>
  );
}
