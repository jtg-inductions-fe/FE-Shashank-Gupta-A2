import type { ElementType } from 'react';

import type { ButtonProps as MuiButtonProps } from '@mui/material/Button';

export type ButtonProps<RootComponent extends ElementType = 'button'> = Omit<
    MuiButtonProps<RootComponent>,
    'component'
> & {
    component?: RootComponent;
};
