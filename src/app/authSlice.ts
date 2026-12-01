import { initializeAuth, login } from './authThunks';

import { MESSAGES } from '@constant';
import { createSlice } from '@reduxjs/toolkit';
import type { AuthState } from '@types';

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    isInitializing: true,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload ?? MESSAGES.invalidUsernamePassword;
            })
            .addCase(initializeAuth.fulfilled, (state, action) => {
                state.isInitializing = false;

                if (action.payload) {
                    state.user = action.payload.user;
                    state.token = action.payload.token;
                    state.isAuthenticated = true;
                }
            })
            .addCase(initializeAuth.rejected, (state, action) => {
                state.isInitializing = false;
                state.error = action.payload ?? MESSAGES.unableToRestoreSession;
            });
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
