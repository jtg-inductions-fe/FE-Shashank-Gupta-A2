import { MESSAGES } from '@constant';

const BASE_URL = import.meta.env.VITE_GITHUB_API_BASE_URL;

export class GitHubApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
    ) {
        super(message);
        this.name = 'GitHubApiError';
    }
}

export const githubFetch = async <T>(
    endpoint: string,
    token?: string,
    options: RequestInit = {},
): Promise<T> => {
    const headers = new Headers(options.headers);

    headers.set('Accept', 'application/vnd.github+json');

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new GitHubApiError(
            `${MESSAGES.githubApiRequestFailed}: ${response.status}`,
            response.status,
        );
    }

    return (await response.json()) as T;
};
