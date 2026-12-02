import { Box, Group } from '@mantine/core';
import { IconHeart, IconShoppingCart } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import styles from './HeaderActions.module.scss';

interface HeaderActionsProps {
  onNavigate: () => void;
}

export function HeaderActions({ onNavigate }: HeaderActionsProps) {
  return (
    <Group component="ul" gap="md" wrap="nowrap" className={styles.actions}>
      <li>
        <ActionLink
          to={paths.favorites}
          icon={<IconHeart size={22} stroke={1.75} />}
          label="Обране"
          onNavigate={onNavigate}
        />
      </li>
      <li>
        <ActionLink
          to={paths.cart}
          icon={<IconShoppingCart size={22} stroke={1.75} />}
          label="Кошик"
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
  onNavigate: () => void;
}

function ActionLink({ to, icon, label, onNavigate }: ActionLinkProps) {
  return (
    <NavLink to={to} className={styles.action} aria-label={label} onClick={onNavigate}>
      {icon}
      <Box component="span" visibleFrom="md">
        {label}
      </Box>
    </NavLink>
  );
}
