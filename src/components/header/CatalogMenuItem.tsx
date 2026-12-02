import { type FocusEvent, useId, useRef } from 'react';
import { NavLink, useMatch } from 'react-router';
import { paths } from '../../app/paths';
import { useDisclosure } from '../../hooks/useDisclosure';
import { useDismiss } from '../../hooks/useDismiss';
import { useCategories } from '../../queries/useCategories';
import type { Category } from '../../types/category';
import { ChevronDownIcon } from '../icons/icons';
import styles from './MainMenu.module.scss';

interface CatalogMenuItemProps {
  onNavigate: () => void;
}

export function CatalogMenuItem({ onNavigate }: CatalogMenuItemProps) {
  const submenu = useDisclosure();
  const itemRef = useRef<HTMLLIElement>(null);
  const submenuId = useId();
  const isCatalogPage = useMatch(`${paths.catalog}/*`) !== null;
  const { data: categories = [] } = useCategories();

  useDismiss(itemRef, submenu.close, submenu.isOpen);

  function closeWhenFocusLeaves(event: FocusEvent) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      submenu.close();
    }
  }

  function closeAfterNavigation() {
    submenu.close();
    onNavigate();
  }

  return (
    <li ref={itemRef} className={styles.item} onBlur={closeWhenFocusLeaves}>
      <button
        type="button"
        className={styles.submenuToggle}
        data-active={isCatalogPage}
        aria-expanded={submenu.isOpen}
        aria-controls={submenuId}
        onClick={submenu.toggle}
      >
        Каталог
        <ChevronDownIcon />
      </button>
      {submenu.isOpen && (
        <CatalogSubmenu id={submenuId} categories={categories} onNavigate={closeAfterNavigation} />
      )}
    </li>
  );
}

interface CatalogSubmenuProps {
  id: string;
  categories: Category[];
  onNavigate: () => void;
}

function CatalogSubmenu({ id, categories, onNavigate }: CatalogSubmenuProps) {
  return (
    <ul id={id} className={styles.submenu}>
      <li>
        <NavLink to={paths.catalog} end className={styles.submenuLink} onClick={onNavigate}>
          Усі товари
        </NavLink>
      </li>
      {categories.map((category) => (
        <li key={category.id}>
          <NavLink
            to={paths.category(category.id)}
            className={styles.submenuLink}
            onClick={onNavigate}
          >
            {category.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
