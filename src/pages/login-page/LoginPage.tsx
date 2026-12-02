import { Container, Stack } from '@mui/material';

import { LoginForm } from '@components/login/LoginForm';

export const LoginPage = () => (
    <Container maxWidth="sm">
        <Stack paddingY={6}>
            <LoginForm />
        </Stack>
    </Container>
);
