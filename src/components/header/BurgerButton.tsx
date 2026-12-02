import { CloseIcon, MenuIcon } from '../icons/icons';
import styles from './BurgerButton.module.scss';

interface BurgerButtonProps {
  isOpen: boolean;
  controlsId: string;
  onClick: () => void;
}

export function BurgerButton({ isOpen, controlsId, onClick }: BurgerButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Меню"
      aria-expanded={isOpen}
      aria-controls={controlsId}
      onClick={onClick}
    >
      {isOpen ? <CloseIcon /> : <MenuIcon />}
    </button>
  );
}
