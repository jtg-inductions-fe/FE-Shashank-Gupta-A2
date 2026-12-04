import { Box, Button, Container, Typography } from '@mui/material';

import { MESSAGES } from '@constant';

function reloadPage() {
    window.location.reload();
}

export const ErrorFallback = () => (
    <Container maxWidth="md">
        <Box>
            <Typography variant="h4">{MESSAGES.somethingWentWrong}</Typography>

            <Typography color="text.secondary">
                We are unable to display this page.
            </Typography>

            <Button variant="contained" onClick={reloadPage}>
                Reload application
            </Button>
        </Box>
    </Container>
);
