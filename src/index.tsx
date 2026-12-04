import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { Provider } from 'react-redux';

import { router } from '@app/router';
import { ErrorHandler } from '@components/ErrorHandler';

import { store } from './store/store';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
    <StrictMode>
        <Provider store={store}>
            <ErrorHandler>
                <RouterProvider router={router} />
            </ErrorHandler>
        </Provider>
    </StrictMode>,
);
