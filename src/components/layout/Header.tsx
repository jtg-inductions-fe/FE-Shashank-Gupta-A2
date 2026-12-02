import { Link as RouterLink } from 'react-router';

import GitHubIcon from '@mui/icons-material/GitHub';
import {
    AppBar,
    Button,
    Link,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';

import { NAVIGATION_ITEMS, ROUTES } from '@constant';

export const Header = () => (
    <AppBar position="static">
        <Toolbar>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                width="100%"
            >
                <Stack direction="row" alignItems="center" spacing={2}>
                    <Link
                        component={RouterLink}
                        to={ROUTES.HOME}
                        color="inherit"
                        underline="none"
                    >
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <GitHubIcon aria-hidden="true" />

                            <Typography variant="body2">
                                GitHub Explorer
                            </Typography>
                        </Stack>
                    </Link>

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

                <Button
                    component={RouterLink}
                    to={ROUTES.LOGIN}
                    color="inherit"
                    variant="outlined"
                >
                    Login
                </Button>
            </Stack>
        </Toolbar>
    </AppBar>
);
