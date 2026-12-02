import { configureStore } from '@reduxjs/toolkit';

const rootReducer = (state = {}) => state;

export const store = configureStore({
    reducer: rootReducer,
});

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export type { AppDispatch, RootState };
