import { Component, type ErrorInfo } from 'react';

import { Box, Button, Container, Typography } from '@mui/material';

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
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            py: 10,
                            gap: 2,
                        }}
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
                    </Box>
                </Container>
            );
        }

        return this.props.children;
    }
}

export { ErrorHandler };
