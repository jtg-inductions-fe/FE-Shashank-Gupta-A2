import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { githubApi } from '@services';
import { getStoredToken, saveToken } from '@utils';

import { createGitHubUser, validPat } from '../test/loginFixtures';
import { server } from '../test/server';

import { MESSAGES } from '@constant';
import { createAppStore } from '@store';

const userEndpoint = 'https://api.github.com/user';

describe('GitHub login API and auth state', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('saves the PAT and populates the authenticated user in Redux on success', async () => {
        const store = createAppStore();
        const user = createGitHubUser('Octocat');
        const authorizationHeader = vi.fn();

        server.use(
            http.get(userEndpoint, ({ request }) => {
                authorizationHeader(request.headers.get('authorization'));
                return HttpResponse.json(user);
            }),
        );

        await expect(
            store
                .dispatch(
                    githubApi.endpoints.login.initiate({
                        username: ' oCTOCAT ',
                        token: validPat,
                    }),
                )
                .unwrap(),
        ).resolves.toEqual(user);

        expect(authorizationHeader).toHaveBeenCalledWith(`Bearer ${validPat}`);
        expect(getStoredToken()).toBe(validPat);
        expect(
            githubApi.endpoints.initializeAuth.select()(store.getState()).data,
        ).toEqual(user);
    });

    it('rejects unauthorized credentials and removes the attempted PAT', async () => {
        const store = createAppStore();

        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 401 }),
            ),
        );

        await expect(
            store
                .dispatch(
                    githubApi.endpoints.login.initiate({
                        username: 'octocat',
                        token: validPat,
                    }),
                )
                .unwrap(),
        ).rejects.toMatchObject({ message: MESSAGES.invalidUsernamePat });

        expect(getStoredToken()).toBeNull();
        expect(
            githubApi.endpoints.initializeAuth.select()(store.getState()).data,
        ).not.toBeDefined();
    });

    it('restores the previous PAT when GitHub authenticates a different username', async () => {
        const store = createAppStore();
        const previousPat = `ghp_${'b'.repeat(36)}`;

        saveToken(previousPat);
        server.use(
            http.get(userEndpoint, () =>
                HttpResponse.json(createGitHubUser('someone-else')),
            ),
        );

        await expect(
            store
                .dispatch(
                    githubApi.endpoints.login.initiate({
                        username: 'octocat',
                        token: validPat,
                    }),
                )
                .unwrap(),
        ).rejects.toMatchObject({ message: MESSAGES.invalidUsernamePat });

        expect(getStoredToken()).toBe(previousPat);
    });

    it('restores the previous PAT when the login request fails temporarily', async () => {
        const store = createAppStore();
        const previousPat = `ghp_${'b'.repeat(36)}`;

        saveToken(previousPat);
        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 503 }),
            ),
        );

        await expect(
            store
                .dispatch(
                    githubApi.endpoints.login.initiate({
                        username: 'octocat',
                        token: validPat,
                    }),
                )
                .unwrap(),
        ).rejects.toMatchObject({ message: MESSAGES.unableToAuthenticate });

        expect(getStoredToken()).toBe(previousPat);
    });

    it('restores the previous PAT when GitHub cannot be reached during login', async () => {
        const store = createAppStore();
        const previousPat = `ghp_${'b'.repeat(36)}`;

        saveToken(previousPat);
        server.use(http.get(userEndpoint, () => HttpResponse.error()));

        await expect(
            store
                .dispatch(
                    githubApi.endpoints.login.initiate({
                        username: 'octocat',
                        token: validPat,
                    }),
                )
                .unwrap(),
        ).rejects.toMatchObject({ message: MESSAGES.unableToAuthenticate });

        expect(getStoredToken()).toBe(previousPat);
    });

    it('restores an existing session using the saved PAT', async () => {
        const store = createAppStore();
        const user = createGitHubUser();
        const authorizationHeader = vi.fn();

        saveToken(validPat);
        server.use(
            http.get(userEndpoint, ({ request }) => {
                authorizationHeader(request.headers.get('authorization'));
                return HttpResponse.json(user);
            }),
        );

        await expect(
            store
                .dispatch(githubApi.endpoints.initializeAuth.initiate())
                .unwrap(),
        ).resolves.toEqual(user);

        expect(authorizationHeader).toHaveBeenCalledWith(`Bearer ${validPat}`);
        expect(getStoredToken()).toBe(validPat);
    });

    it('does not make a GitHub request when there is no saved PAT', async () => {
        const store = createAppStore();
        const request = vi.fn();

        server.use(
            http.get(userEndpoint, () => {
                request();
                return HttpResponse.json(createGitHubUser());
            }),
        );

        await expect(
            store
                .dispatch(githubApi.endpoints.initializeAuth.initiate())
                .unwrap(),
        ).resolves.toBeNull();

        expect(request).not.toHaveBeenCalled();
    });

    it('clears an expired saved PAT when session restoration receives 401', async () => {
        const store = createAppStore();
        saveToken(validPat);

        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 401 }),
            ),
        );

        await expect(
            store
                .dispatch(githubApi.endpoints.initializeAuth.initiate())
                .unwrap(),
        ).resolves.toBeNull();

        expect(getStoredToken()).toBeNull();
    });

    it('preserves a saved PAT when session restoration fails temporarily', async () => {
        const store = createAppStore();
        saveToken(validPat);

        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 503 }),
            ),
        );

        await expect(
            store
                .dispatch(githubApi.endpoints.initializeAuth.initiate())
                .unwrap(),
        ).rejects.toMatchObject({
            message: MESSAGES.unableToRestoreSession,
        });

        expect(getStoredToken()).toBe(validPat);
    });
});
