import { createBrowserRouter } from 'react-router';

import { GuestRoute } from '@components/common/RouteGuards/GuestRoute';
import { ProtectedRoute } from '@components/common/RouteGuards/ProtectedRoute';
import { RouteErrorHandler } from '@components/ErrorHandler';
import { Layout } from '@components/layout';
import { HomePage } from '@pages/HomePage';
import { LoginPage } from '@pages/LoginPage/LoginPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { UserDetailsPage } from '@pages/UserDetailsPage';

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
                        path: ROUTES.USER_PROFILE,
                        Component: UserDetailsPage,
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
