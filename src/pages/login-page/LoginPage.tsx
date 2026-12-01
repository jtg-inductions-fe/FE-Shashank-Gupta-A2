import { Container } from '@mui/material';

import LoginForm from '@components/login/LoginForm';

function LoginPage() {
    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <LoginForm />
        </Container>
    );
}

export default LoginPage;
