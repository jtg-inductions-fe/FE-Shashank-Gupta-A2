import { createAsyncThunk } from '@reduxjs/toolkit';

import { GitHubApiError, githubFetch } from '@services';

import { MESSAGES } from '@constant';
import type { GitHubUser, UserDetailsThunkConfig } from '@types';

const fetchUserProfile = createAsyncThunk<
    GitHubUser,
    string | undefined,
    UserDetailsThunkConfig
>(
    'userDetails/fetchProfile',
    async (username, { getState, rejectWithValue }) => {
        if (!username) {
            return rejectWithValue(MESSAGES.unableToFetchProfile);
        }

        const { auth } = getState();
        const isOwnProfile = Boolean(
            auth.isAuthenticated &&
                auth.user &&
                username.toLowerCase() === auth.user.login.toLowerCase(),
        );
        const endpoint = isOwnProfile
            ? '/user'
            : `/users/${encodeURIComponent(username)}`;

        try {
            return await githubFetch<GitHubUser>(
                endpoint,
                isOwnProfile ? (auth.token ?? undefined) : undefined,
            );
        } catch (requestError: unknown) {
            return rejectWithValue(
                requestError instanceof GitHubApiError &&
                    requestError.status === 404
                    ? `No GitHub user found with username "${username}".`
                    : requestError instanceof Error
                      ? requestError.message
                      : MESSAGES.unableToFetchProfile,
            );
        }
    },
);

export { fetchUserProfile };
