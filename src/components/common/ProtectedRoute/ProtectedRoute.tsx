import { Navigate, Outlet } from 'react-router';

import { CircularProgress } from '@mui/material';

import { ROUTES } from '@constant';
import { useAuth } from '@hooks';

export const ProtectedRoute = () => {
    const { isAuthenticated, isInitializing } = useAuth();

    if (isInitializing) {
        return <CircularProgress />;
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} />;
    }

    return <Outlet />;
};
