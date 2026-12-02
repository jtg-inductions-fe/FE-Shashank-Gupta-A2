import { createBrowserRouter } from 'react-router';

import { GuestRoute } from '@components/common/route-guards/GuestRoute';
import { ProtectedRoute } from '@components/common/route-guards/ProtectedRoute';
import { RouteErrorHandler } from '@components/ErrorHandler';
import { Layout } from '@components/layout';
import { HomePage } from '@pages/HomePage';
import { LoginPage } from '@pages/login-page/LoginPage';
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
                        element: <GuestRoute />,
                        children: [
                            {
                                path: ROUTES.LOGIN,
                                Component: LoginPage,
                            },
                        ],
                    },
                    {
                        element: <ProtectedRoute />,
                        children: [],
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
