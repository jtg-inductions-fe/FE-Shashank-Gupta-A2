import { Link } from 'react-router';

import GitHubIcon from '@mui/icons-material/GitHub';
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';

import { NAVIGATION_ITEMS, ROUTES } from '@constant';

export function Header() {
    return (
        <AppBar
            position="static"
            sx={{
                borderBottom: 1,
                borderColor: 'divider',
            }}
        >
            <Toolbar
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                    }}
                >
                    <Box
                        component={Link}
                        to={ROUTES.HOME}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        <GitHubIcon fontSize="small" aria-hidden="true" />

                        <Typography variant="body2" component="span">
                            GitHub Explorer
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {NAVIGATION_ITEMS.map((item) => (
                            <Button
                                key={item.path}
                                component={Link}
                                to={item.path}
                                color="inherit"
                            >
                                {item.label}
                            </Button>
                        ))}
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                    }}
                >
                    <Button
                        component={Link}
                        to={ROUTES.LOGIN}
                        color="inherit"
                        variant="outlined"
                        sx={{ ml: 2 }}
                    >
                        Login
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
