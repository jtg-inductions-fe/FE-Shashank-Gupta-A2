import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import type { GitHubUser, GitHubUserSearchResponse } from './github';

export interface GitHubApiError {
    status?: FetchBaseQueryError['status'];
    message: string;
}

export type ApiErrorDetails = Partial<GitHubApiError>;

export type GitHubApiData = GitHubUser | GitHubUserSearchResponse;
