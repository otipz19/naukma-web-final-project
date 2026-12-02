import { createBrowserRouter } from 'react-router';
import { breadcrumb } from '../components/breadcrumbs/breadcrumbHandle';
import { CategoryCrumbLabel } from '../components/breadcrumbs/CategoryCrumbLabel';
import { RootLayout } from '../layouts/RootLayout';
import { CartPage } from '../pages/CartPage';
import { CatalogPage } from '../pages/CatalogPage';
import { ContactsPage } from '../pages/ContactsPage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RouteErrorPage } from '../pages/RouteErrorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    handle: breadcrumb('Головна'),
    children: [
      {
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          {
            path: 'catalog',
            handle: breadcrumb('Каталог'),
            children: [
              { index: true, element: <CatalogPage /> },
              {
                path: ':categoryId',
                element: <CatalogPage />,
                handle: breadcrumb(<CategoryCrumbLabel />),
              },
            ],
          },
          { path: 'favorites', element: <FavoritesPage />, handle: breadcrumb('Обране') },
          { path: 'cart', element: <CartPage />, handle: breadcrumb('Кошик') },
          { path: 'contacts', element: <ContactsPage />, handle: breadcrumb('Контакти') },
          { path: '*', element: <NotFoundPage />, handle: breadcrumb('Сторінку не знайдено') },
        ],
      },
    ],
  },
]);
