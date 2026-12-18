import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout';
import AboutPage from '../pages/AboutPage';

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [{ path: 'about', Component: AboutPage }],
  },
];

export const router = createBrowserRouter(routes);
