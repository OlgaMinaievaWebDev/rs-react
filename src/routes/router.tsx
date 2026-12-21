import { createBrowserRouter, redirect } from 'react-router';
import RootLayout from '../layouts/RootLayout';
import AboutPage from '../pages/AboutPage';
import CharactersPage from '../pages/CharactersPage';
import NotFoundPage from '../pages/NotFoundPage';
import { charactersLoader } from './loaders';
import CharacterDetailsPage, { characterDetailsLoader } from '../pages/CharacterDetailsPage';

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        loader: () => redirect('characters?page=1'),
      },
      {
        path: 'characters',
        Component: CharactersPage,
        loader: charactersLoader,
        children: [
          {
            path: ':id',
            Component: CharacterDetailsPage,
            loader: characterDetailsLoader,
          },
        ],
      },
      { path: 'about', Component: AboutPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];

export const router = createBrowserRouter(routes);
