import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

import { useAppDispatch } from '@store/hooks';
import { initializeAuth } from '@store/thunks/authThunks';

export const Root = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        void dispatch(initializeAuth());
    }, [dispatch]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Outlet />
        </ThemeProvider>
    );
};
