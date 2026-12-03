import { paths } from '../../app/paths';

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  link: string;
  linkLabel: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'embroidery',
    title: 'Вишиванки ручної роботи',
    subtitle: 'Сорочки та сукні з традиційними орнаментами різних регіонів України.',
    imageUrl: 'https://picsum.photos/seed/kalyna-hero-1/1600/600',
    link: paths.category('embroidery'),
    linkLabel: 'Переглянути вишиванки',
  },
  {
    id: 'ceramics',
    title: 'Кераміка з душею',
    subtitle: 'Глечики, горнята та свистульки від майстрів Опішні та Косова.',
    imageUrl: 'https://picsum.photos/seed/kalyna-hero-2/1600/600',
    link: paths.category('ceramics'),
    linkLabel: 'До кераміки',
  },
  {
    id: 'magnets',
    title: 'Київ на згадку',
    subtitle: 'Магніти та листівки з краєвидами Андріївського узвозу.',
    imageUrl: 'https://picsum.photos/seed/kalyna-hero-3/1600/600',
    link: paths.category('magnets'),
    linkLabel: 'Обрати сувенір',
  },
];
