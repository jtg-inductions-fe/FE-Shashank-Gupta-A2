import { Navigate, Outlet } from 'react-router';

import { ROUTES } from '@constant';
import { useAuth } from '@hooks';

export const GuestRoute = () => {
    const { isAuthenticated, isInitializing } = useAuth();

    if (isInitializing) {
        return null;
    }

    if (isAuthenticated) {
        return <Navigate to={ROUTES.HOME} />;
    }

    return <Outlet />;
};
