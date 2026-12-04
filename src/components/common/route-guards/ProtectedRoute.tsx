import { Navigate, Outlet } from 'react-router';

import { CircularProgress } from '@mui/material';

import { ROUTES } from '@constant';
import { useAppSelector } from '@store/hooks';

export const ProtectedRoute = () => {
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
};
