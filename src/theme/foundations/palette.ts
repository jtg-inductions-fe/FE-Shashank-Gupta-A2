import type { PaletteOptions } from '@mui/material/styles';

import { COLORS } from '@constant';

/* Custom Palette */
export const palette: PaletteOptions = {
    mode: 'dark',

    primary: {
        main: COLORS.GREEN,
    },

    secondary: {
        main: COLORS.GRAY,
    },

    background: {
        default: COLORS.BACKGROUND,
        paper: COLORS.SURFACE,
    },

    text: {
        primary: COLORS.TEXT_PRIMARY,
        secondary: COLORS.TEXT_SECONDARY,
    },

    divider: COLORS.BORDER,

    success: {
        main: COLORS.GREEN,
    },

    error: {
        main: COLORS.RED,
    },

    warning: {
        main: COLORS.YELLOW,
    },

    info: {
        main: COLORS.BLUE,
    },
};
