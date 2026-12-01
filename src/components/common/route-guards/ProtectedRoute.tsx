import { Navigate, Outlet } from 'react-router';

import { CircularProgress } from '@mui/material';

import { useAppSelector } from '@app/hooks';

import { ROUTES } from '@constant';

function ProtectedRoute() {
    const { isAuthenticated, isInitializing } = useAppSelector(
        (state) => state.auth,
    );

    if (isInitializing) {
        return <CircularProgress />;
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
