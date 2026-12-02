import { Box, Group, Indicator } from '@mantine/core';
import { IconHeart, IconShoppingCart } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import { useCartCount } from '../../stores/cartStore';
import { useFavoritesCount } from '../../stores/favoritesStore';
import styles from './HeaderActions.module.scss';

interface HeaderActionsProps {
  onNavigate: () => void;
}

export function HeaderActions({ onNavigate }: HeaderActionsProps) {
  const favoritesCount = useFavoritesCount();
  const cartCount = useCartCount();

  return (
    <Group component="ul" gap="md" wrap="nowrap" className={styles.actions}>
      <li>
        <ActionLink
          to={paths.favorites}
          icon={<IconHeart size={22} stroke={1.75} />}
          label="Обране"
          count={favoritesCount}
          onNavigate={onNavigate}
        />
      </li>
      <li>
        <ActionLink
          to={paths.cart}
          icon={<IconShoppingCart size={22} stroke={1.75} />}
          label="Кошик"
          count={cartCount}
          onNavigate={onNavigate}
        />
      </li>
    </Group>
  );
}

interface ActionLinkProps {
  to: string;
  icon: ReactNode;
  label: string;
  count?: number;
  onNavigate: () => void;
}

function ActionLink({ to, icon, label, count = 0, onNavigate }: ActionLinkProps) {
  const accessibleLabel = count > 0 ? `${label}: ${count}` : label;

  return (
    <NavLink to={to} className={styles.action} aria-label={accessibleLabel} onClick={onNavigate}>
      <Indicator label={count} size={16} disabled={count === 0}>
        {icon}
      </Indicator>
      <Box component="span" visibleFrom="md">
        {label}
      </Box>
    </NavLink>
  );
}
