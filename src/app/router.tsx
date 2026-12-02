import { createBrowserRouter } from 'react-router';

import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomePage,
    },
    {
        path: '*',
        Component: NotFoundPage,
    },
]);

export { router };
