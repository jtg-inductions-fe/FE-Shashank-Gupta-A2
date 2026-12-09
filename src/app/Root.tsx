import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { NotificationProvider } from '@components/common/Notification';
import { theme } from '@theme';

import { useAppDispatch } from '@hooks';
import { initializeAuth } from '@store/thunks';

export const Root = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        void dispatch(initializeAuth());
    }, [dispatch]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <NotificationProvider>
                <Outlet />
            </NotificationProvider>
        </ThemeProvider>
    );
};
