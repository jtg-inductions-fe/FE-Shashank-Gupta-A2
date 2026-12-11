import type { GitHubUser } from '@types';

export const validPat = `ghp_${'a'.repeat(36)}`;

export const createGitHubUser = (login = 'octocat'): GitHubUser => ({
    id: 1,
    login,
    name: 'The Octocat',
    avatar_url: 'https://github.com/images/error/octocat_happy.gif',
    html_url: `https://github.com/${login}`,
    bio: null,
    location: null,
    email: null,
    followers: 20,
    following: 0,
});
