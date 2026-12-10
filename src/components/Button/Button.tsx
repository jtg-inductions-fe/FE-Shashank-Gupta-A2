import type { ElementType } from 'react';

import { Button as MuiButton } from '@mui/material';

import type { ButtonProps } from './Button.types';

export const Button = <RootComponent extends ElementType = 'button'>(
    props: ButtonProps<RootComponent>,
) => <MuiButton {...props} />;
