import { Outlet } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { NotificationProvider } from '@components/common/Notification';
import { useInitializeAuthQuery } from '@services';
import { theme } from '@theme';

export const Root = () => {
    useInitializeAuthQuery();

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <NotificationProvider>
                <Outlet />
            </NotificationProvider>
        </ThemeProvider>
    );
};
