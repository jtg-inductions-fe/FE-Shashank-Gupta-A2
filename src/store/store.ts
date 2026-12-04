import { configureStore } from '@reduxjs/toolkit';

const rootReducer = (state = {}) => state;

type RootState = ReturnType<typeof rootReducer>;

export const createAppStore = (preloadedState?: RootState) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

const store = createAppStore();

type AppStore = ReturnType<typeof createAppStore>;
type AppDispatch = AppStore['dispatch'];

export { type AppDispatch, type AppStore, type RootState, store };
