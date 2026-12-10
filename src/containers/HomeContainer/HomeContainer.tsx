import GitHubIcon from '@mui/icons-material/GitHub';
import { Container, Stack, Typography } from '@mui/material';

export const HomeContainer = () => (
    <Container maxWidth="md">
        <Stack alignItems="center" textAlign="center" spacing={3} paddingY={10}>
            <GitHubIcon fontSize="large" aria-hidden="true" />
            <Typography variant="h1">Explore GitHub</Typography>
            <Typography variant="body1" color="text.secondary">
                Discover GitHub developers, explore their profiles, and find
                interesting repositories and people.
            </Typography>
        </Stack>
    </Container>
);
