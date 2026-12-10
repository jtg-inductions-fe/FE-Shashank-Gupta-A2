import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { githubApi } from '@services';

const rootReducer = combineReducers({
    [githubApi.reducerPath]: githubApi.reducer,
});

type RootState = ReturnType<typeof rootReducer>;

const createAppStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(githubApi.middleware),
    });

const store = createAppStore();

type AppStore = ReturnType<typeof createAppStore>;
type AppDispatch = AppStore['dispatch'];

export {
    type AppDispatch,
    type AppStore,
    createAppStore,
    type RootState,
    store,
};
