import { GitHubUser } from './github';

import { RootState } from '@store/store';

export interface UserDetailsState {
    requestedUsername: string | null;
    profile: GitHubUser | null;
    isLoading: boolean;
    error: string | null;
    currentRequestId: string | null;
}

export type UserDetailsThunkConfig = {
    state: RootState;
    rejectValue: string;
};
