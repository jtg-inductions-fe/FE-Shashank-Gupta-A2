import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router';

import { Alert, Button, Stack, TextField, Typography } from '@mui/material';

import { ROUTES } from '@constant';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { login } from '@store/thunks/authThunks';

const MIN_TOKEN_LENGTH = 8;

export const LoginForm = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { isLoading, error } = useAppSelector((state) => state.auth);

    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');

    const isTokenInvalid = token.length > 0 && token.length < MIN_TOKEN_LENGTH;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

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

            {error && <Alert severity="error">{error}</Alert>}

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
                helperText={
                    isTokenInvalid
                        ? `Token must be at least ${MIN_TOKEN_LENGTH} characters long.`
                        : ''
                }
                slotProps={{
                    htmlInput: {
                        minLength: MIN_TOKEN_LENGTH,
                    },
                }}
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
