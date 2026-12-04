import { createBrowserRouter } from 'react-router';

import { RouteErrorHandler } from '@components/ErrorHandler';
import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';

import { Root } from './Root';

const router = createBrowserRouter([
    {
        element: <Root />,
        ErrorBoundary: RouteErrorHandler,
        children: [
            {
                path: '/',
                Component: HomePage,
            },
            {
                path: '*',
                Component: NotFoundPage,
            },
        ],
    },
]);

export { router };
