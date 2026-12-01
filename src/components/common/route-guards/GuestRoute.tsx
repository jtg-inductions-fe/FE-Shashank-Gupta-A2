import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@app/hooks';

import { ROUTES } from '@constant';

function GuestRoute() {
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
}

export default GuestRoute;
