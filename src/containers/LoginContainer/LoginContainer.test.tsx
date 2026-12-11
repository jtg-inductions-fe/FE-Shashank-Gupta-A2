import { createMemoryRouter, RouterProvider } from 'react-router';
import { Provider } from 'react-redux';

import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { Root } from '@app/Root';
import { GuestRoute } from '@components/common/GuestRoute/GuestRoute';
import { LoginPage } from '@pages/LoginPage/LoginPage';
import { githubApi } from '@services';

import { createGitHubUser, validPat } from '../../test/loginFixtures';
import { server } from '../../test/server';

import { MESSAGES } from '@constant';
import { createAppStore } from '@store';
import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

const userEndpoint = 'https://api.github.com/user';

const renderLoginFlow = () => {
    const store = createAppStore();
    const router = createMemoryRouter(
        [
            {
                path: '/',
                element: <Root />,
                children: [
                    {
                        element: <GuestRoute />,
                        children: [
                            {
                                path: 'login',
                                element: <LoginPage />,
                            },
                        ],
                    },
                    {
                        index: true,
                        element: <div data-testid="home-page">Home</div>,
                    },
                ],
            },
        ],
        { initialEntries: ['/login'] },
    );

    render(
        <Provider store={store}>
            <RouterProvider router={router} />
        </Provider>,
    );

    return { store, router };
};

describe('GitHub login flow', () => {
    it('renders required credentials fields and disables submit until both are entered', async () => {
        const user = userEvent.setup();
        renderLoginFlow();

        const usernameInput = await screen.findByRole('textbox', {
            name: 'GitHub Username',
        });
        const tokenInput = screen.getByLabelText(/Personal Access Token/);
        const submitButton = screen.getByRole('button', { name: 'Login' });

        expect(usernameInput).toBeRequired();
        expect(tokenInput).toBeRequired();
        expect(submitButton).toBeDisabled();

        await user.type(usernameInput, '   ');
        expect(submitButton).toBeDisabled();
        await user.clear(usernameInput);
        await user.type(usernameInput, 'octocat');
        expect(submitButton).toBeDisabled();

        await user.type(tokenInput, '   ');
        expect(submitButton).toBeDisabled();
        await user.clear(tokenInput);
        await user.type(tokenInput, validPat);
        expect(submitButton).toBeEnabled();
    });

    it('shows PAT format feedback and does not send an invalid credential request', async () => {
        const user = userEvent.setup();
        const request = vi.fn();
        server.use(
            http.get(userEndpoint, () => {
                request();
                return HttpResponse.json(createGitHubUser());
            }),
        );
        renderLoginFlow();

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            'not-a-valid-token',
        );

        expect(screen.getByText(MESSAGES.invalidPatFormat)).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.invalidPatFormat,
        );
        expect(request).not.toHaveBeenCalled();
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
    });

    it('submits credentials, updates auth state, and navigates to the home route', async () => {
        const user = userEvent.setup();
        const storeAndRouter = renderLoginFlow();
        const githubUser = createGitHubUser();
        const authorizationHeader = vi.fn();
        let releaseResponse!: () => void;
        const responseGate = new Promise<void>((resolve) => {
            releaseResponse = resolve;
        });

        server.use(
            http.get(userEndpoint, async ({ request }) => {
                authorizationHeader(request.headers.get('authorization'));
                await responseGate;
                return HttpResponse.json(githubUser);
            }),
        );

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            validPat,
        );
        await user.click(screen.getByRole('button', { name: 'Login' }));

        try {
            expect(
                await screen.findByRole('button', { name: 'Logging in...' }),
            ).toBeDisabled();
        } finally {
            releaseResponse();
        }

        expect(await screen.findByTestId('home-page')).toBeInTheDocument();
        expect(storeAndRouter.router.state.location.pathname).toBe('/');
        expect(localStorage.getItem('github_token')).toBe(validPat);
        expect(authorizationHeader).toHaveBeenCalledWith(`Bearer ${validPat}`);
        await waitFor(() => {
            expect(
                githubApi.endpoints.initializeAuth.select()(
                    storeAndRouter.store.getState(),
                ).data,
            ).toEqual(githubUser);
        });
    });

    it('accepts a valid fine-grained PAT', async () => {
        const user = userEvent.setup();
        const fineGrainedPat = `github_pat_${'a'.repeat(82)}`;
        renderLoginFlow();
        server.use(
            http.get(userEndpoint, () => HttpResponse.json(createGitHubUser())),
        );

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            fineGrainedPat,
        );

        expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled();
        expect(
            screen.queryByText(MESSAGES.invalidPatFormat),
        ).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByTestId('home-page')).toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBe(fineGrainedPat);
    });

    it('redirects an authenticated visitor away from the login route', async () => {
        localStorage.setItem('github_token', validPat);
        server.use(
            http.get(userEndpoint, () => HttpResponse.json(createGitHubUser())),
        );

        renderLoginFlow();

        expect(await screen.findByTestId('home-page')).toBeInTheDocument();
        expect(
            screen.queryByRole('heading', { name: 'Login with GitHub' }),
        ).not.toBeInTheDocument();
    });

    it('reports rejected credentials without navigating or persisting the attempted PAT', async () => {
        const user = userEvent.setup();
        renderLoginFlow();
        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 401 }),
            ),
        );

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            validPat,
        );
        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.invalidUsernamePat,
        );
        expect(
            await screen.findByRole('heading', { name: 'Login with GitHub' }),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBeNull();
    });

    it('reports a temporary login failure without navigating or persisting the PAT', async () => {
        const user = userEvent.setup();
        renderLoginFlow();
        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 503 }),
            ),
        );

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            validPat,
        );
        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.unableToAuthenticate,
        );
        expect(
            screen.getByRole('heading', { name: 'Login with GitHub' }),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBeNull();
    });

    it('reports a network failure without navigating or persisting the PAT', async () => {
        const user = userEvent.setup();
        renderLoginFlow();
        server.use(http.get(userEndpoint, () => HttpResponse.error()));

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            validPat,
        );
        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.unableToAuthenticate,
        );
        expect(
            screen.getByRole('heading', { name: 'Login with GitHub' }),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBeNull();
    });

    it('rejects credentials when the PAT belongs to a different GitHub user', async () => {
        const user = userEvent.setup();
        renderLoginFlow();
        server.use(
            http.get(userEndpoint, () =>
                HttpResponse.json(createGitHubUser('someone-else')),
            ),
        );

        await user.type(
            await screen.findByRole('textbox', { name: 'GitHub Username' }),
            'octocat',
        );
        await user.type(
            screen.getByLabelText(/Personal Access Token/),
            validPat,
        );
        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.invalidUsernamePat,
        );
        expect(
            screen.getByRole('heading', { name: 'Login with GitHub' }),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBeNull();
    });

    it('clears an expired saved PAT and leaves the login form available', async () => {
        localStorage.setItem('github_token', validPat);
        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 401 }),
            ),
        );

        renderLoginFlow();

        expect(
            await screen.findByRole('heading', { name: 'Login with GitHub' }),
        ).toBeInTheDocument();
        expect(localStorage.getItem('github_token')).toBeNull();
    });

    it('shows a session restoration error and preserves the saved PAT', async () => {
        localStorage.setItem('github_token', validPat);
        server.use(
            http.get(
                userEndpoint,
                () => new HttpResponse(null, { status: 503 }),
            ),
        );

        renderLoginFlow();

        expect(await screen.findByRole('alert')).toHaveTextContent(
            MESSAGES.unableToRestoreSession,
        );
        expect(localStorage.getItem('github_token')).toBe(validPat);
    });
});
