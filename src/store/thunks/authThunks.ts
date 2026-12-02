import { createAsyncThunk } from '@reduxjs/toolkit';

import { GitHubApiError, githubFetch } from '@services';
import { getStoredToken, removeToken, saveToken } from '@utils';

import { MESSAGES } from '@constant';
import type {
    AuthResponse,
    AuthThunkConfig,
    GitHubUser,
    LoginCredentials,
} from '@types';

const login = createAsyncThunk<AuthResponse, LoginCredentials, AuthThunkConfig>(
    'auth/login',
    async ({ username, token }, { rejectWithValue }) => {
        try {
            const user = await githubFetch<GitHubUser>('/user', token);

            if (user.login.toLowerCase() !== username.trim().toLowerCase()) {
                return rejectWithValue(MESSAGES.invalidUsernamePassword);
            }

            saveToken(token);

            return {
                user,
                token,
            };
        } catch (error) {
            if (error instanceof GitHubApiError && error.status === 401) {
                return rejectWithValue(MESSAGES.invalidUsernamePassword);
            }

            return rejectWithValue(MESSAGES.unableToAuthenticate);
        }
    },
);

const initializeAuth = createAsyncThunk<
    AuthResponse | null,
    void,
    AuthThunkConfig
>('auth/initialize', async (_, { rejectWithValue }) => {
    const token = getStoredToken();

    if (!token) {
        return null;
    }

    try {
        const user = await githubFetch<GitHubUser>('/user', token);

        return {
            user,
            token,
        };
    } catch (error) {
        if (error instanceof GitHubApiError && error.status === 401) {
            removeToken();
            return null;
        }

        return rejectWithValue(MESSAGES.unableToRestoreSession);
    }
});

export { initializeAuth, login };
