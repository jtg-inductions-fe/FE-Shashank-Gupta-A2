import { type MouseEvent, useState } from 'react';
import { Link as RouterLink } from 'react-router';

import GitHubIcon from '@mui/icons-material/GitHub';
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

import { removeToken } from '@utils';

import { HeaderUserSearch } from './HeaderUserSearch';

import { NAVIGATION_ITEMS, ROUTES } from '@constant';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { logout } from '@store/slices/authSlice';

export const Header = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, isInitializing, user } = useAppSelector(
        (state) => state.auth,
    );

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const isMenuOpen = Boolean(anchorEl);

    const handleAvatarClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleMenuClose();
        removeToken();
        dispatch(logout());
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
                                <GitHubIcon aria-hidden="true" />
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

                    <HeaderUserSearch />

                    {isInitializing ? (
                        <Skeleton variant="circular" width={40} height={40} />
                    ) : isAuthenticated ? (
                        <>
                            <IconButton
                                onClick={handleAvatarClick}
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
