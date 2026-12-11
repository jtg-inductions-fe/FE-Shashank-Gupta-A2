import {
    combineReducers,
    configureStore,
    isRejected,
    type Middleware,
} from '@reduxjs/toolkit';

import { githubApi } from '@services';
import { notifyApiError } from '@utils';

import { MESSAGES } from '@constant';

const rootReducer = combineReducers({
    [githubApi.reducerPath]: githubApi.reducer,
});

type RootState = ReturnType<typeof rootReducer>;

const apiErrorNotificationMiddleware: Middleware = () => (next) => (action) => {
    const result = next(action);

    if (
        isRejected(action) &&
        action.type.startsWith(`${githubApi.reducerPath}/`)
    ) {
        const payload = action.payload;
        const message =
            typeof payload === 'object' &&
            payload !== null &&
            'message' in payload &&
            typeof payload.message === 'string'
                ? payload.message
                : (action.error.message ?? MESSAGES.githubApiRequestFailed);

        notifyApiError(message);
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
