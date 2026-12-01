export const paths = {
  home: '/',
  catalog: '/catalog',
  category: (categoryId: string) => `/catalog/${encodeURIComponent(categoryId)}`,
  product: (productId: string) => `/products/${encodeURIComponent(productId)}`,
  favorites: '/favorites',
  cart: '/cart',
  checkout: '/checkout',
  about: '/about',
  contacts: '/contacts',
};
