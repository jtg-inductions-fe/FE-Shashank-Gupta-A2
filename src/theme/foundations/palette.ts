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
        default: COLORS.DARK_GRAY,
        paper: COLORS.CHARCOAL,
    },

    text: {
        primary: COLORS.LIGHT_GRAY,
        secondary: COLORS.GRAY,
    },

    divider: COLORS.SLATE_GRAY,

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
