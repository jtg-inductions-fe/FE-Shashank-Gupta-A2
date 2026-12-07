import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import {
    Alert,
    Avatar,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Container,
    Divider,
    Link,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

import { GitHubApiError, githubFetch } from '@services';

import { MESSAGES } from '@constant';
import { useAppSelector } from '@store/hooks';
import type { GitHubUser } from '@types';

export const UserDetailsPage = () => {
    const { username } = useParams();
    const {
        isAuthenticated,
        token,
        user: authenticatedUser,
    } = useAppSelector((state) => state.auth);
    const [profile, setProfile] = useState<GitHubUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const isOwnProfile = Boolean(
        username &&
            isAuthenticated &&
            authenticatedUser &&
            username.toLowerCase() === authenticatedUser.login.toLowerCase(),
    );

    useEffect(() => {
        if (!username) {
            setError(MESSAGES.unableToFetchProfile);
            setIsLoading(false);
            return;
        }

        const endpoint = isOwnProfile
            ? '/user'
            : `/users/${encodeURIComponent(username)}`;

        setProfile(null);
        setError(null);
        setIsLoading(true);

        void githubFetch<GitHubUser>(
            endpoint,
            isOwnProfile ? (token ?? undefined) : undefined,
        )
            .then((userProfile) => {
                setProfile(userProfile);
            })
            .catch((requestError: unknown) => {
                setError(
                    requestError instanceof GitHubApiError &&
                        requestError.status === 404
                        ? `No GitHub user found with username "${username}".`
                        : requestError instanceof Error
                          ? requestError.message
                          : MESSAGES.unableToFetchProfile,
                );
            })
            .finally(() => {
                setIsLoading(false);
            });

        return () => {};
    }, [isOwnProfile, token, username]);

    if (isLoading) {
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
        return (
            <Container maxWidth="sm">
                <Stack paddingY={6}>
                    <Alert severity="error">
                        {error ?? MESSAGES.unableToFetchProfile}
                    </Alert>
                </Stack>
            </Container>
        );
    }

    const blogUrl = profile.blog
        ? profile.blog.startsWith('http://') ||
          profile.blog.startsWith('https://')
            ? profile.blog
            : `https://${profile.blog}`
        : null;

    const stats = [
        { label: 'Followers', value: profile.followers ?? 0 },
        { label: 'Following', value: profile.following ?? 0 },
        { label: 'Public repositories', value: profile.public_repos ?? 0 },
        ...(isOwnProfile
            ? [
                  {
                      label: 'Private repositories',
                      value:
                          profile.total_private_repos ??
                          profile.owned_private_repos ??
                          0,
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
                                href={profile.html_url}
                                target="_blank"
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
                                        {value.toLocaleString()}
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
