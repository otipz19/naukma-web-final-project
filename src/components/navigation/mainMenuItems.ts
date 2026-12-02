import { paths } from '../../app/paths';

export interface MenuLink {
  label: string;
  to: string;
}

export type MainMenuItem = ({ kind: 'link' } & MenuLink) | { kind: 'catalog'; label: string };

export const mainMenuItems: MainMenuItem[] = [
  { kind: 'link', label: 'Головна', to: paths.home },
  { kind: 'catalog', label: 'Каталог' },
  { kind: 'link', label: 'Про нас', to: paths.about },
  { kind: 'link', label: 'Контакти', to: paths.contacts },
];
