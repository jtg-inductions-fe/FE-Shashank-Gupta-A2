import { ROUTES } from './routes';

export const NAVIGATION_ITEMS = [
    {
        label: 'Home',
        path: ROUTES.HOME,
    },
    {
        label: 'Not Found',
        path: ROUTES.NOT_FOUND,
    },
    {
        label: 'Protected',
        path: ROUTES.PROTECTED,
    },
    {
        label: 'Internal Server Error',
        path: ROUTES.INTERNAL_SERVER_ERROR,
    },
] as const;
