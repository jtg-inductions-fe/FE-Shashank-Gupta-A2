import { createBrowserRouter } from 'react-router';

import { GuestRoute } from '@components/common/GuestRoute';
import { ProtectedRoute } from '@components/common/ProtectedRoute';
import { RouteErrorHandler } from '@components/ErrorHandler';
import { Layout } from '@components/layout';
import { HomePage } from '@pages/HomePage';
import { InternalServerErrorPage } from '@pages/InternalServerErrorPage';
import { LoginPage } from '@pages/LoginPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { ProtectedPage } from '@pages/ProtectedPage';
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
                        path: ROUTES.NOT_FOUND,
                        Component: NotFoundPage,
                    },
                    {
                        path: ROUTES.INTERNAL_SERVER_ERROR,
                        Component: InternalServerErrorPage,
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
                        children: [
                            {
                                path: ROUTES.PROTECTED,
                                Component: ProtectedPage,
                            },
                        ],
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
