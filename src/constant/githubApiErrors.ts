export const GITHUB_API_ERROR_MESSAGES: Record<string, string> = {
    401: 'GitHub authentication failed.',
    403: 'GitHub API rate limit exceeded or access was denied. Please try again later.',
    404: 'GitHub user was not found.',
    422: 'GitHub could not process this request. Try a different query.',
    FETCH_ERROR: 'Unable to connect to GitHub. Check your internet connection.',
};
