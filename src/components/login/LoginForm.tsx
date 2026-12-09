import { type FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { Button, Stack, TextField, Typography } from '@mui/material';

import { GITHUB_PAT_REGEX, MESSAGES, ROUTES } from '@constant';
import { useAppDispatch, useAuth, useNotification } from '@hooks';
import { login } from '@store/thunks';

export const LoginForm = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { showNotification } = useNotification();

    const { isLoading, error } = useAuth();

    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');

    const isTokenInvalid = token.length > 0 && !GITHUB_PAT_REGEX.test(token);

    useEffect(() => {
        if (error) {
            showNotification(error, 'error');
        }
    }, [error, showNotification]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!GITHUB_PAT_REGEX.test(token)) {
            showNotification(MESSAGES.invalidPatFormat, 'error');
            return;
        }

        try {
            await dispatch(login({ username, token })).unwrap();
            void navigate(ROUTES.HOME);
        } catch {}
    };

    return (
        <Stack
            component="form"
            onSubmit={(event) => {
                void handleSubmit(event);
            }}
            spacing={5}
        >
            <Typography variant="h4" component="h1">
                Login with GitHub
            </Typography>

            <TextField
                label="GitHub Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                fullWidth
                autoComplete="username"
            />

            <TextField
                label="Personal Access Token"
                type="password"
                value={token}
                onChange={(event) => setToken(event.target.value)}
                required
                fullWidth
                autoComplete="off"
                error={isTokenInvalid}
                helperText={isTokenInvalid ? MESSAGES.invalidPatFormat : ''}
            />

            <Button
                type="submit"
                variant="contained"
                disabled={isLoading || !username.trim() || !token.trim()}
            >
                {isLoading ? 'Logging in...' : 'Login'}
            </Button>
        </Stack>
    );
};
