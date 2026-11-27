import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import ErrorHandler from 'components/error-boundary/ErrorHandler';
import { Provider } from 'react-redux';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

import App from './App';
import { store } from './app/store';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
    <StrictMode>
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <ErrorHandler>
                    <App />
                </ErrorHandler>
            </ThemeProvider>
        </Provider>
    </StrictMode>,
);
