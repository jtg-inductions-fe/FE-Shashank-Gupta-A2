import {
    combineReducers,
    configureStore,
    type ThunkAction,
    type UnknownAction,
} from '@reduxjs/toolkit';

import { authReducer } from './slices/authSlice';

const rootReducer = combineReducers({
    auth: authReducer,
});

type RootState = ReturnType<typeof rootReducer>;

const createAppStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

const store = createAppStore();

type AppStore = ReturnType<typeof createAppStore>;
type AppDispatch = AppStore['dispatch'];
type AppThunk = ThunkAction<void, RootState, unknown, UnknownAction>;

export {
    type AppDispatch,
    type AppStore,
    type AppThunk,
    createAppStore,
    type RootState,
    store,
};
