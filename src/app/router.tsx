import { createBrowserRouter } from 'react-router';

import { RouteErrorHandler } from '@components/ErrorHandler';
import { Layout } from '@components/layout/Layout';
import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';

import { Root } from './Root';

import { ROUTES } from '@constant';

const router = createBrowserRouter([
    {
        element: <Root />,
        ErrorBoundary: RouteErrorHandler,
        children: [
            {
                element: <Layout />,
                children: [
                    {
                        path: ROUTES.HOME,
                        Component: HomePage,
                    },
                    {
                        path: '*',
                        Component: NotFoundPage,
                    },
                ],
            },
        ],
    },
]);

export { router };
