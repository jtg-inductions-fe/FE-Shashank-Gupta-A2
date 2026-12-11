import { type MouseEvent, useState } from 'react';
import { Link as RouterLink } from 'react-router';

import { GitHub } from '@mui/icons-material';
import {
    AppBar,
    Avatar,
    Button,
    Divider,
    IconButton,
    Link as MuiLink,
    Menu,
    MenuItem,
    Skeleton,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';

import { githubApi } from '@services';
import { removeItem } from '@utils';

import { NAVIGATION_ITEMS, ROUTES, TOKEN_KEY } from '@constant';
import { HeaderUserSearchContainer } from '@containers/HeaderUserSearchContainer';
import { useAppDispatch, useAuth } from '@hooks';

export const HeaderContainer = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, isInitializing, user } = useAuth();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const isMenuOpen = Boolean(anchorEl);

    const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleMenuClose();
        removeItem(TOKEN_KEY);
        dispatch(githubApi.util.resetApiState());
    };

    return (
        <AppBar position="static">
            <Toolbar>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    width="100%"
                >
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <MuiLink
                            component={RouterLink}
                            to={ROUTES.HOME}
                            color="inherit"
                            underline="none"
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <GitHub aria-hidden="true" />
                                <Typography variant="body2">
                                    GitHub Explorer
                                </Typography>
                            </Stack>
                        </MuiLink>
                        <Stack direction="row" alignItems="center" spacing={1}>
                            {NAVIGATION_ITEMS.map((item) => (
                                <Button
                                    key={item.path}
                                    component={RouterLink}
                                    to={item.path}
                                    color="inherit"
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </Stack>
                    </Stack>

                    <HeaderUserSearchContainer />

                    {isInitializing ? (
                        <Skeleton variant="circular" width={40} height={40} />
                    ) : isAuthenticated ? (
                        <>
                            <IconButton
                                onClick={handleMenuOpen}
                                aria-label="Open account menu"
                                aria-controls={
                                    isMenuOpen ? 'account-menu' : undefined
                                }
                                aria-haspopup="true"
                                aria-expanded={isMenuOpen}
                                color="inherit"
                            >
                                <Avatar
                                    src={user?.avatar_url}
                                    alt={user?.login ?? 'User'}
                                />
                            </IconButton>
                            <Menu
                                id="account-menu"
                                anchorEl={anchorEl}
                                open={isMenuOpen}
                                onClose={handleMenuClose}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                                <MenuItem disabled>{user?.login}</MenuItem>
                                <Divider />
                                {user && (
                                    <MenuItem
                                        component={RouterLink}
                                        to={`/${encodeURIComponent(user.login)}`}
                                        onClick={handleMenuClose}
                                    >
                                        Profile
                                    </MenuItem>
                                )}
                                <MenuItem onClick={handleLogout}>
                                    Logout
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <Button
                            component={RouterLink}
                            to={ROUTES.LOGIN}
                            color="inherit"
                            variant="outlined"
                        >
                            Login
                        </Button>
                    )}
                </Stack>
            </Toolbar>
        </AppBar>
    );
};
