import type { GitHubUser } from './github';

export interface AuthState {
    user: GitHubUser | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isInitializing: boolean;
    error: string | null;
    currentInitializationRequestId: string | null;
}

export interface LoginCredentials {
    username: string;
    token: string;
}

export interface AuthResponse {
    user: GitHubUser;
    token: string;
}

export type AuthThunkConfig = {
    rejectValue: string;
};
