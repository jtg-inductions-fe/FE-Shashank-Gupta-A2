import { createBrowserRouter } from 'react-router';

import { RouteErrorHandler } from '@components/ErrorHandler';
import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';

const router = createBrowserRouter([
    {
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
