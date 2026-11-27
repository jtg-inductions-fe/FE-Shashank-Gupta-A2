import type { PaletteOptions } from '@mui/material/styles';

import { COLORS } from '@constant';

/* Custom Palette */
export const palette: PaletteOptions = {
    // TODO: Add necessary colors here
    primary: {
        main: COLORS.PRIMARY.MAIN,
    },

    secondary: {
        main: COLORS.SECONDARY.MAIN,
    },

    background: {
        default: COLORS.BACKGROUND.DEFAULT,
        paper: COLORS.BACKGROUND.PAPER,
    },

    text: {
        primary: COLORS.TEXT.PRIMARY,
        secondary: COLORS.TEXT.SECONDARY,
    },

    divider: COLORS.DIVIDER,

    success: {
        main: COLORS.SUCCESS.MAIN,
    },

    error: {
        main: COLORS.ERROR.MAIN,
    },

    warning: {
        main: COLORS.WARNING.MAIN,
    },

    info: {
        main: COLORS.INFO.MAIN,
    },
};
