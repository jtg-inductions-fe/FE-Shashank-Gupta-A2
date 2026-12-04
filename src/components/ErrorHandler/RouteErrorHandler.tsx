import { useRouteError } from 'react-router';

import { ErrorFallback } from './ErrorFallback';

export const RouteErrorHandler = () => {
    const error = useRouteError();

    console.error('Route error:', error);

    return <ErrorFallback />;
};
