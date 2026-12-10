import { Autocomplete as MuiAutocomplete } from '@mui/material';

import type { AutocompleteProps } from './Autocomplete.types';

export const Autocomplete = <
    Value,
    Multiple extends boolean | undefined = false,
    DisableClearable extends boolean | undefined = false,
    FreeSolo extends boolean | undefined = false,
>(
    props: AutocompleteProps<Value, Multiple, DisableClearable, FreeSolo>,
) => <MuiAutocomplete {...props} />;
