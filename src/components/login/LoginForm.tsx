import { type FormEvent, useState } from 'react';

import { useNavigate } from 'react-router';

import { Alert, Box, Button, TextField, Typography } from '@mui/material';

import { login } from '@app/authThunks';
import { useAppDispatch, useAppSelector } from '@app/hooks';

import { ROUTES } from '@constant';

function LoginForm() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { isLoading, error } = useAppSelector((state) => state.auth);

    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            await dispatch(login({ username, token })).unwrap();
            void navigate(ROUTES.HOME);
        } catch {}
    };

    return (
        <Box
            component="form"
            onSubmit={(event) => {
                void handleSubmit(event);
            }}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}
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
            />

            <Button
                type="submit"
                variant="contained"
                disabled={isLoading || !username.trim() || !token.trim()}
            >
                {isLoading ? 'Logging in...' : 'Login'}
            </Button>
        </Box>
    );
}

export default LoginForm;
