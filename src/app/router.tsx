import { createBrowserRouter } from 'react-router';
import { breadcrumb } from '../components/breadcrumbs/breadcrumbHandle';
import { CategoryCrumbLabel } from '../components/breadcrumbs/CategoryCrumbLabel';
import { ProductCrumbLabel } from '../components/breadcrumbs/ProductCrumbLabel';
import { RootLayout } from '../layouts/RootLayout';
import { AboutPage } from '../pages/AboutPage';
import { CartPage } from '../pages/CartPage';
import { CatalogPage } from '../pages/CatalogPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContactsPage } from '../pages/ContactsPage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProductPage } from '../pages/ProductPage';
import { RouteErrorPage } from '../pages/RouteErrorPage';
import { paths } from './paths';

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
            handle: breadcrumb('Каталог', paths.catalog),
            children: [
              { path: 'catalog', element: <CatalogPage /> },
              {
                path: 'catalog/:categoryId',
                element: <CatalogPage />,
                handle: breadcrumb(<CategoryCrumbLabel />),
              },
              {
                path: 'products/:productId',
                element: <ProductPage />,
                handle: breadcrumb(<ProductCrumbLabel />),
              },
            ],
          },
          {
            handle: breadcrumb('Кошик', paths.cart),
            children: [
              { path: 'cart', element: <CartPage /> },
              {
                path: 'checkout',
                element: <CheckoutPage />,
                handle: breadcrumb('Оформлення замовлення'),
              },
            ],
          },
          { path: 'favorites', element: <FavoritesPage />, handle: breadcrumb('Обране') },
          { path: 'about', element: <AboutPage />, handle: breadcrumb('Про нас') },
          { path: 'contacts', element: <ContactsPage />, handle: breadcrumb('Контакти') },
          { path: '*', element: <NotFoundPage />, handle: breadcrumb('Сторінку не знайдено') },
        ],
      },
    ],
  },
]);
