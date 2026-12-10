import { useParams } from 'react-router';

import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import {
    Alert,
    CardContent,
    CircularProgress,
    Container,
    Divider,
    Link,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

import { getApiErrorMessage, useGetGitHubUserQuery } from '@services';

import type { ProfileStatistic } from './UserDetailsContainer.types';
import { Avatar, Button, Card } from '../../components';

import { MESSAGES } from '@constant';
import { useAuth } from '@hooks';

export const UserDetailsContainer = () => {
    const { username } = useParams();
    const { isAuthenticated, user: authenticatedUser } = useAuth();
    const isOwnProfile = Boolean(
        username &&
            isAuthenticated &&
            authenticatedUser &&
            username.toLowerCase() === authenticatedUser.login.toLowerCase(),
    );
    const {
        data: profile,
        isFetching,
        error,
    } = useGetGitHubUserQuery(
        { username: username ?? '', isOwnProfile },
        { skip: !username },
    );

    if (isFetching) {
        return (
            <Container maxWidth="sm">
                <Stack alignItems="center" paddingY={10} spacing={2}>
                    <CircularProgress aria-label="Loading profile" size={36} />
                    <Typography color="text.secondary">
                        Loading profile...
                    </Typography>
                </Stack>
            </Container>
        );
    }

    if (error || !profile) {
        const errorMessage =
            error && 'status' in error && error.status === 404
                ? `No GitHub user found with username "${username}".`
                : getApiErrorMessage(error, MESSAGES.unableToFetchProfile);

        return (
            <Container maxWidth="sm">
                <Stack paddingY={6}>
                    <Alert severity="error">{errorMessage}</Alert>
                </Stack>
            </Container>
        );
    }

    const trimmedBlog = profile.blog?.trim();
    const blogUrl = trimmedBlog
        ? /^https?:\/\//i.test(trimmedBlog)
            ? trimmedBlog
            : `https://${trimmedBlog}`
        : null;
    const stats: ProfileStatistic[] = [
        { label: 'Followers', value: profile.followers ?? 0 },
        { label: 'Following', value: profile.following ?? 0 },
        {
            label: 'Public repositories',
            value: profile.public_repos ?? 'Unavailable',
        },
        ...(isOwnProfile
            ? [
                  {
                      label: 'Private repositories',
                      value:
                          profile.total_private_repos ??
                          profile.owned_private_repos ??
                          'Unavailable',
                  },
              ]
            : []),
    ];

    return (
        <Container maxWidth="md">
            <Stack paddingY={{ xs: 3, sm: 5 }} spacing={3}>
                <Card variant="outlined">
                    <CardContent>
                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            alignItems={{ xs: 'center', sm: 'flex-start' }}
                            spacing={3}
                        >
                            <Avatar
                                src={profile.avatar_url}
                                alt={`${profile.login}'s avatar`}
                            />
                            <Stack
                                alignItems={{ xs: 'center', sm: 'flex-start' }}
                                flexGrow={1}
                                spacing={1}
                            >
                                <Typography variant="h4">
                                    {profile.name || profile.login}
                                </Typography>
                                <Typography
                                    color="text.secondary"
                                    variant="body2"
                                >
                                    @{profile.login}
                                </Typography>
                                {profile.bio && (
                                    <Typography color="text.secondary">
                                        {profile.bio}
                                    </Typography>
                                )}
                                {profile.location && (
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={0.5}
                                    >
                                        <LocationOnOutlinedIcon
                                            color="action"
                                            fontSize="small"
                                            aria-hidden="true"
                                        />
                                        <Typography variant="body2">
                                            {profile.location}
                                        </Typography>
                                    </Stack>
                                )}
                            </Stack>
                            <Button
                                component="a"
                                href={profile.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                startIcon={<GitHubIcon />}
                                variant="outlined"
                            >
                                GitHub profile
                            </Button>
                        </Stack>
                    </CardContent>
                </Card>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    aria-label="Profile statistics"
                >
                    {stats.map(({ label, value }) => (
                        <Stack flex={1} key={label}>
                            <Paper variant="outlined">
                                <Stack
                                    alignItems="center"
                                    padding={2}
                                    spacing={0.5}
                                >
                                    <Typography variant="h5">
                                        {typeof value === 'number'
                                            ? value.toLocaleString()
                                            : value}
                                    </Typography>
                                    <Typography
                                        color="text.secondary"
                                        variant="body2"
                                        textAlign="center"
                                    >
                                        {label}
                                    </Typography>
                                </Stack>
                            </Paper>
                        </Stack>
                    ))}
                </Stack>

                {(blogUrl || profile.email) && (
                    <Card variant="outlined">
                        <CardContent>
                            <Stack spacing={2}>
                                <Typography variant="h6">
                                    Contact and links
                                </Typography>
                                <Divider />
                                {blogUrl && (
                                    <Link
                                        href={blogUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="hover"
                                    >
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <LanguageIcon
                                                fontSize="small"
                                                aria-hidden="true"
                                            />
                                            <Typography variant="body2">
                                                {profile.blog}
                                            </Typography>
                                        </Stack>
                                    </Link>
                                )}
                                {profile.email && (
                                    <Link
                                        href={`mailto:${profile.email}`}
                                        underline="hover"
                                    >
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <EmailOutlinedIcon
                                                fontSize="small"
                                                aria-hidden="true"
                                            />
                                            <Typography variant="body2">
                                                {profile.email}
                                            </Typography>
                                        </Stack>
                                    </Link>
                                )}
                            </Stack>
                        </CardContent>
                    </Card>
                )}
            </Stack>
        </Container>
    );
};
