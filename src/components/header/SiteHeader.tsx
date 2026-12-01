import { Link } from 'react-router';
import { paths } from '../../app/paths';
import { HeaderActions } from './HeaderActions';
import { MainMenu } from './MainMenu';
import styles from './SiteHeader.module.scss';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to={paths.home} className={styles.brand}>
          Калина
        </Link>
        <MainMenu />
        <HeaderActions />
      </div>
    </header>
  );
}
