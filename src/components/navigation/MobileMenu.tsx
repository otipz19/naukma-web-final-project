import { AppShell, NavLink, ScrollArea } from '@mantine/core';
import { Link, useMatch } from 'react-router';
import { useCatalogLinks, useIsCatalogSection } from './catalogNavigation';
import { mainMenuItems, type MenuLink } from './mainMenuItems';

interface MobileMenuProps {
  onNavigate: () => void;
}

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <AppShell.Section grow component={ScrollArea} p="md">
      <nav aria-label="Головне меню">
        {mainMenuItems.map((item) =>
          item.kind === 'catalog' ? (
            <CatalogSection key={item.label} label={item.label} onNavigate={onNavigate} />
          ) : (
            <PanelLink key={item.to} link={item} onNavigate={onNavigate} />
          ),
        )}
      </nav>
    </AppShell.Section>
  );
}

interface CatalogSectionProps {
  label: string;
  onNavigate: () => void;
}

function CatalogSection({ label, onNavigate }: CatalogSectionProps) {
  const links = useCatalogLinks();
  const isCatalogSection = useIsCatalogSection();

  return (
    <NavLink
      label={label}
      active={isCatalogSection}
      variant="subtle"
      defaultOpened={isCatalogSection}
    >
      {links.map((link) => (
        <PanelLink key={link.to} link={link} onNavigate={onNavigate} />
      ))}
    </NavLink>
  );
}

interface PanelLinkProps {
  link: MenuLink;
  onNavigate: () => void;
}

function PanelLink({ link, onNavigate }: PanelLinkProps) {
  const isActive = useMatch(link.to) !== null;

  return (
    <NavLink
      component={Link}
      to={link.to}
      label={link.label}
      active={isActive}
      aria-current={isActive ? 'page' : undefined}
      onClick={onNavigate}
    />
  );
}
