import { GitHubUser } from './github';

import { RootState } from '@store/store';

export interface UserDetailsState {
    profile: GitHubUser | null;
    isLoading: boolean;
    error: string | null;
    currentRequestId: string | null;
}

export type UserDetailsThunkConfig = {
    state: RootState;
    rejectValue: string;
};
