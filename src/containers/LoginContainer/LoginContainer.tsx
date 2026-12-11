import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router';

import { Button, Container, Stack, TextField, Typography } from '@mui/material';

import { useLoginMutation } from '@services';

import { GITHUB_PAT_REGEX, MESSAGES, ROUTES } from '@constant';
import { useNotification } from '@hooks';

export const LoginContainer = () => {
    const navigate = useNavigate();
    const { showNotification } = useNotification();
    const [login, { isLoading }] = useLoginMutation();
    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');
    const isTokenInvalid = token.length > 0 && !GITHUB_PAT_REGEX.test(token);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!GITHUB_PAT_REGEX.test(token)) {
            showNotification(MESSAGES.invalidPatFormat, 'error');
            return;
        }

        const result = await login({ username, token });
        if (result.data) {
            void navigate(ROUTES.HOME);
        }
    };

    return (
        <Container maxWidth="sm">
            <Stack paddingY={6}>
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
                        helperText={
                            isTokenInvalid ? MESSAGES.invalidPatFormat : ''
                        }
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={
                            isLoading || !username.trim() || !token.trim()
                        }
                    >
                        {isLoading ? 'Logging in...' : 'Login'}
                    </Button>
                </Stack>
            </Stack>
        </Container>
    );
};
