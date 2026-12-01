import { getStoredToken, removeToken, saveToken } from '@utils';

import { logout } from './authSlice';
import type { AppThunk } from './store';

import { MESSAGES } from '@constant';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { GitHubApiError, githubFetch } from '@services';
import type { AuthResponse, AuthThunkConfig, LoginCredentials } from '@types';
import type { GitHubUser } from '@types';

export const login = createAsyncThunk<
    AuthResponse,
    LoginCredentials,
    AuthThunkConfig
>('auth/login', async ({ username, token }, { rejectWithValue }) => {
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
});

export const initializeAuth = createAsyncThunk<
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

export const logoutUser = (): AppThunk => (dispatch) => {
    removeToken();
    dispatch(logout());
};
