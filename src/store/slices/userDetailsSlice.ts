import { createSlice } from '@reduxjs/toolkit';

import { UserDetailsState } from '@types';

import { logout } from './authSlice';

import { MESSAGES } from '@constant';
import { fetchUserProfile } from '@store/thunks';

const initialState: UserDetailsState = {
    profile: null,
    isLoading: true,
    error: null,
    currentRequestId: null,
};

const userDetailsSlice = createSlice({
    name: 'userDetails',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(logout, () => initialState)
            .addCase(fetchUserProfile.pending, (state, action) => {
                state.profile = null;
                state.isLoading = true;
                state.error = null;
                state.currentRequestId = action.meta.requestId;
            })
            .addCase(fetchUserProfile.fulfilled, (state, action) => {
                if (state.currentRequestId !== action.meta.requestId) {
                    return;
                }

                state.profile = action.payload;
                state.isLoading = false;
                state.currentRequestId = null;
            })
            .addCase(fetchUserProfile.rejected, (state, action) => {
                if (state.currentRequestId !== action.meta.requestId) {
                    return;
                }

                state.isLoading = false;
                state.error = action.payload ?? MESSAGES.unableToFetchProfile;
                state.currentRequestId = null;
            });
    },
});

const userDetailsReducer = userDetailsSlice.reducer;

export { userDetailsReducer };
