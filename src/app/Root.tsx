import { Outlet } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

export const Root = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <Outlet />
    </ThemeProvider>
);
