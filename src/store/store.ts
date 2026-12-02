import { configureStore } from '@reduxjs/toolkit';

import { authReducer } from './slices/authSlice';

const rootReducer = {
    auth: authReducer,
};

const createAppStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

const store = createAppStore();

type AppStore = ReturnType<typeof createAppStore>;
type RootState = ReturnType<AppStore['getState']>;
type AppDispatch = AppStore['dispatch'];

export { createAppStore, store, type AppDispatch, type AppStore, type RootState };
