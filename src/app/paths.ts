export const paths = {
  home: '/',
  catalog: '/catalog',
  category: (categoryId: string) => `/catalog/${encodeURIComponent(categoryId)}`,
  favorites: '/favorites',
  cart: '/cart',
  contacts: '/contacts',
};
