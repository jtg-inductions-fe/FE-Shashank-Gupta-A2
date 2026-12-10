import {
    type BaseQueryFn,
    createApi,
    type FetchArgs,
    fetchBaseQuery,
    type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import { getStoredToken, removeToken, saveToken } from '@utils';

import { MESSAGES } from '@constant';
import type {
    GitHubUser,
    GitHubUserSearchResponse,
    LoginCredentials,
} from '@types';

const BASE_URL = 'https://api.github.com';
export interface GitHubApiError {
    status: FetchBaseQueryError['status'];
    message: string;
}

const customError = (message: string): GitHubApiError => ({
    status: 'CUSTOM_ERROR' as const,
    message,
});

const rawBaseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
        headers.set('Accept', 'application/vnd.github+json');
        const token = getStoredToken();
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

const getGitHubErrorMessage = (error: FetchBaseQueryError): string => {
    switch (error.status) {
        case 401:
            return 'GitHub authentication failed.';
        case 403:
            return 'GitHub API rate limit exceeded or access was denied. Please try again later.';
        case 404:
            return 'GitHub user was not found.';
        case 422:
            return 'GitHub could not process this request. Try a different query.';
        case 'FETCH_ERROR':
            return 'Unable to connect to GitHub. Check your internet connection.';
        default:
            return MESSAGES.githubApiRequestFailed;
    }
};

const baseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown,
    GitHubApiError
> = async (args, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error) {
        return {
            error: {
                status: result.error.status,
                message: getGitHubErrorMessage(result.error),
            },
        };
    }

    return { data: result.data };
};

export const githubApi = createApi({
    reducerPath: 'githubApi',
    baseQuery,
    tagTypes: ['Profile'],
    endpoints: (builder) => ({
        login: builder.mutation<GitHubUser, LoginCredentials>({
            queryFn: async (
                { username, token },
                _api,
                _extraOptions,
                baseQueryWithConfig,
            ) => {
                const previousToken = getStoredToken();
                const restorePreviousToken = () => {
                    if (previousToken === null) {
                        removeToken();
                    } else {
                        saveToken(previousToken);
                    }
                };
                saveToken(token);

                const result = await baseQueryWithConfig('/user');
                if (result.error) {
                    restorePreviousToken();

                    return {
                        error: customError(
                            result.error.status === 401
                                ? MESSAGES.invalidUsernamePat
                                : MESSAGES.unableToAuthenticate,
                        ),
                    };
                }

                const user = result.data as GitHubUser;
                if (
                    user.login.toLowerCase() !== username.trim().toLowerCase()
                ) {
                    restorePreviousToken();
                    return {
                        error: customError(MESSAGES.invalidUsernamePat),
                    };
                }

                return { data: user };
            },
            async onQueryStarted(_credentials, { dispatch, queryFulfilled }) {
                const user = await queryFulfilled.then(
                    ({ data }) => data,
                    () => null,
                );
                if (!user) {
                    return;
                }

                await dispatch(
                    githubApi.util.upsertQueryData(
                        'initializeAuth',
                        undefined,
                        user,
                    ),
                );
            },
            invalidatesTags: ['Profile'],
        }),
        initializeAuth: builder.query<GitHubUser | null, void>({
            queryFn: async (_arg, _api, _extraOptions, baseQueryWithConfig) => {
                const token = getStoredToken();
                if (!token) {
                    return { data: null };
                }

                const result = await baseQueryWithConfig('/user');
                if (result.error) {
                    if (result.error.status === 401) {
                        removeToken();
                        return { data: null };
                    }
                    return {
                        error: customError(MESSAGES.unableToRestoreSession),
                    };
                }

                return {
                    data: result.data as GitHubUser,
                };
            },
        }),
        getGitHubUser: builder.query<
            GitHubUser,
            { username: string; isOwnProfile: boolean }
        >({
            query: ({ username, isOwnProfile }) =>
                isOwnProfile
                    ? '/user'
                    : `/users/${encodeURIComponent(username)}`,
            providesTags: (_result, _error, arg) => [
                { type: 'Profile', id: arg.username.toLowerCase() },
            ],
        }),
        searchUsers: builder.query<
            GitHubUserSearchResponse,
            { query: string; page: number }
        >({
            query: ({ query, page }) =>
                `/search/users?q=${encodeURIComponent(query)}&per_page=10&page=${page}`,
        }),
    }),
});

export const {
    useLoginMutation,
    useInitializeAuthQuery,
    useGetGitHubUserQuery,
    useLazySearchUsersQuery,
} = githubApi;

export const getApiErrorMessage = (
    error: unknown,
    fallback: string = MESSAGES.githubApiRequestFailed,
): string =>
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
        ? error.message
        : fallback;
