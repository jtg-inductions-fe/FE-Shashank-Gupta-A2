import {
    combineReducers,
    configureStore,
    isAnyOf,
    type Middleware,
} from '@reduxjs/toolkit';

import { githubApi } from '@services';
import { notifyApiError } from '@utils';

import { MESSAGES } from '@constant';

const rootReducer = combineReducers({
    [githubApi.reducerPath]: githubApi.reducer,
});

type RootState = ReturnType<typeof rootReducer>;

const isGitHubApiRejected = isAnyOf(
    githubApi.endpoints.login.matchRejected,
    githubApi.endpoints.initializeAuth.matchRejected,
    githubApi.endpoints.getGitHubUser.matchRejected,
    githubApi.endpoints.searchUsers.matchRejected,
);

const apiErrorNotificationMiddleware: Middleware<object, RootState> =
    () => (next) => (action) => {
        const result = next(action);

        if (isGitHubApiRejected(action)) {
            notifyApiError(
                action.payload?.message ??
                    action.error.message ??
                    MESSAGES.githubApiRequestFailed,
            );
        }

        return result;
    };

const createAppStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(
                githubApi.middleware,
                apiErrorNotificationMiddleware,
            ),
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
