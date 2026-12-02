import { Box, Menu, UnstyledButton } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { NavLink } from 'react-router';
import { useCatalogLinks, useIsCatalogSection } from './catalogNavigation';
import { mainMenuItems } from './mainMenuItems';
import styles from './DesktopMenu.module.scss';

export function DesktopMenu() {
  return (
    <Box component="nav" aria-label="Головне меню" visibleFrom="md">
      <ul className={styles.list}>
        {mainMenuItems.map((item) => (
          <li key={item.label} className={styles.item}>
            {item.kind === 'catalog' ? (
              <CatalogDropdown label={item.label} />
            ) : (
              <NavLink to={item.to} end className={styles.link}>
                {item.label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}

function CatalogDropdown({ label }: { label: string }) {
  const links = useCatalogLinks();
  const isCatalogSection = useIsCatalogSection();

  return (
    <Menu position="bottom-start" shadow="md" width={240}>
      <Menu.Target>
        <UnstyledButton className={styles.link} data-active={isCatalogSection || undefined}>
          {label}
          <IconChevronDown size={16} className={styles.chevron} />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        {links.map((link) => (
          <Menu.Item
            key={link.to}
            component={NavLink}
            to={link.to}
            end
            className={styles.dropdownItem}
          >
            {link.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
