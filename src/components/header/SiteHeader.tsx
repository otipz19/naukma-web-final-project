import { Anchor, Burger, Container, Group } from '@mantine/core';
import { Link } from 'react-router';
import { paths } from '../../app/paths';
import { DesktopMenu } from '../navigation/DesktopMenu';
import { HeaderActions } from './HeaderActions';

interface SiteHeaderProps {
  isMenuOpen: boolean;
  mobileMenuId: string;
  onMenuToggle: () => void;
  onNavigate: () => void;
}

export function SiteHeader({
  isMenuOpen,
  mobileMenuId,
  onMenuToggle,
  onNavigate,
}: SiteHeaderProps) {
  return (
    <Container size="lg" h="100%">
      <Group h="100%" justify="space-between" wrap="nowrap">
        <Anchor
          component={Link}
          to={paths.home}
          fz="xl"
          fw={700}
          underline="never"
          onClick={onNavigate}
        >
          Калина
        </Anchor>
        <DesktopMenu />
        <Group gap="xs" wrap="nowrap">
          <HeaderActions onNavigate={onNavigate} />
          <Burger
            opened={isMenuOpen}
            onClick={onMenuToggle}
            hiddenFrom="md"
            size="sm"
            aria-label="Меню"
            aria-expanded={isMenuOpen}
            aria-controls={mobileMenuId}
          />
        </Group>
      </Group>
    </Container>
  );
}
