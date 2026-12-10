import { TextField as MuiTextField } from '@mui/material';

import type { TextFieldProps } from './TextField.types';

export const TextField = (props: TextFieldProps) => <MuiTextField {...props} />;
