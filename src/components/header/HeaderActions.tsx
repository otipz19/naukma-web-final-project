import { NavLink } from 'react-router';
import { paths } from '../../app/paths';
import { CartIcon, HeartIcon } from '../icons/icons';
import styles from './HeaderActions.module.scss';

export function HeaderActions() {
  return (
    <ul className={styles.actions}>
      <li>
        <NavLink to={paths.favorites} className={styles.action}>
          <HeartIcon />
          Обране
        </NavLink>
      </li>
      <li>
        <NavLink to={paths.cart} className={styles.action}>
          <CartIcon />
          Кошик
        </NavLink>
      </li>
    </ul>
  );
}
