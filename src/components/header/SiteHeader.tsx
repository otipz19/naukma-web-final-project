import { useId, useRef } from 'react';
import { Link } from 'react-router';
import { paths } from '../../app/paths';
import { useDisclosure } from '../../hooks/useDisclosure';
import { useDismiss } from '../../hooks/useDismiss';
import { BurgerButton } from './BurgerButton';
import { HeaderActions } from './HeaderActions';
import { MainMenu } from './MainMenu';
import styles from './SiteHeader.module.scss';

export function SiteHeader() {
  const mobileMenu = useDisclosure();
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useDismiss(headerRef, mobileMenu.close, mobileMenu.isOpen);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.inner}>
        <Link to={paths.home} className={styles.brand} onClick={mobileMenu.close}>
          Калина
        </Link>
        <MainMenu id={menuId} isOpen={mobileMenu.isOpen} onNavigate={mobileMenu.close} />
        <div className={styles.end}>
          <HeaderActions onNavigate={mobileMenu.close} />
          <BurgerButton
            isOpen={mobileMenu.isOpen}
            controlsId={menuId}
            onClick={mobileMenu.toggle}
          />
        </div>
      </div>
    </header>
  );
}
