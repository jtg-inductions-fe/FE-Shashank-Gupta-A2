import { Navigate, Outlet } from 'react-router';

import { ROUTES } from '@constant';
import { useAppSelector } from '@store/hooks';

export const GuestRoute = () => {
    const { isAuthenticated, isInitializing } = useAppSelector(
        (state) => state.auth,
    );

    if (isInitializing) {
        return null;
    }

    if (isAuthenticated) {
        return <Navigate to={ROUTES.HOME} />;
    }

    return <Outlet />;
};
