import { Component, type ErrorInfo } from 'react';

import { Button, Container, Stack, Typography } from '@mui/material';

import { ErrorHandlerProps, ErrorHandlerState } from './ErrorHandler.types';

import { MESSAGES } from '@constant';

function reloadPage() {
    window.location.reload();
}

class ErrorHandler extends Component<ErrorHandlerProps, ErrorHandlerState> {
    state: ErrorHandlerState = {
        hasError: false,
    };

    static getDerivedStateFromError(): ErrorHandlerState {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Application error:', error);
        console.error('Component stack:', errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Container maxWidth="md">
                    <Stack
                        direction="column"
                        alignItems="center"
                        textAlign="center"
                        spacing={2}
                    >
                        <Typography variant="h4">
                            {MESSAGES.somethingWentWrong}
                        </Typography>

                        <Typography color="text.secondary">
                            We are unable to display this page.
                        </Typography>

                        <Button variant="contained" onClick={reloadPage}>
                            Reload application
                        </Button>
                    </Stack>
                </Container>
            );
        }

        return this.props.children;
    }
}

export { ErrorHandler };
