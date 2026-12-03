import { type UIEvent, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useGitHubUserSearch } from 'hooks/useGitHubUserSearch';

import SearchIcon from '@mui/icons-material/Search';
import {
    Autocomplete,
    Avatar,
    CircularProgress,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import type { GitHubUser } from '@types';

const MIN_SEARCH_LENGTH = 2;
const SCROLL_THRESHOLD = 40;

export const HeaderUserSearch = () => {
    const navigate = useNavigate();

    const {
        searchQuery,
        setSearchQuery,
        searchResults,
        isSearching,
        isLoadingMore,
        searchError,
        loadMoreUsers,
    } = useGitHubUserSearch();

    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        setSearchQuery(searchParams.get('search') ?? '');
    }, [searchParams, setSearchQuery]);

    const handleListboxScroll = (event: UIEvent<HTMLUListElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;

        const isNearBottom =
            scrollHeight - scrollTop - clientHeight <= SCROLL_THRESHOLD;

        if (isNearBottom) {
            void loadMoreUsers();
        }
    };

    const handleSearchInputChange = (value: string) => {
        setSearchQuery(value);

        setSearchParams(
            (previousParams) => {
                const nextParams = new URLSearchParams(previousParams);

                if (value.trim()) {
                    nextParams.set('search', value);
                } else {
                    nextParams.delete('search');
                }

                return nextParams;
            },
            { replace: true },
        );
    };

    const handleUserSelect = (selectedUser: GitHubUser | null) => {
        if (!selectedUser) {
            return;
        }

        setSearchQuery('');
        void navigate(`/users/${selectedUser.login}`);
    };

    return (
        <Stack width={{ xs: 180, sm: 260, md: 360 }}>
            <Autocomplete<GitHubUser>
                options={searchResults}
                value={null}
                inputValue={searchQuery}
                loading={isSearching || isLoadingMore}
                open={searchQuery.trim().length >= MIN_SEARCH_LENGTH}
                filterOptions={(options) => options}
                getOptionLabel={(option) => option.login}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onInputChange={(_, value, reason) => {
                    if (reason === 'input' || reason === 'clear') {
                        handleSearchInputChange(value);
                    }
                }}
                onChange={(_, selectedUser) => handleUserSelect(selectedUser)}
                noOptionsText={
                    searchQuery.trim().length < MIN_SEARCH_LENGTH
                        ? `Enter at least ${MIN_SEARCH_LENGTH} characters`
                        : (searchError ?? 'No GitHub users found')
                }
                loadingText="Searching GitHub users..."
                slotProps={{
                    listbox: {
                        onScroll: handleListboxScroll,
                    },
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder="Search GitHub users..."
                        size="small"
                        error={Boolean(searchError)}
                        helperText={searchError}
                        slotProps={{
                            input: {
                                ...params.InputProps,
                                startAdornment: (
                                    <>
                                        <SearchIcon color="action" />
                                        {params.InputProps.startAdornment}
                                    </>
                                ),
                                endAdornment: (
                                    <>
                                        {(isSearching || isLoadingMore) && (
                                            <CircularProgress
                                                color="inherit"
                                                size={18}
                                            />
                                        )}
                                        {params.InputProps.endAdornment}
                                    </>
                                ),
                            },
                        }}
                    />
                )}
                renderOption={(props, option) => (
                    <Stack
                        component="li"
                        {...props}
                        direction="row"
                        alignItems="center"
                        spacing={2}
                    >
                        <Avatar src={option.avatar_url} alt={option.login} />
                        <Stack>
                            <Typography variant="body2" fontWeight={500}>
                                {option.name || option.login}
                            </Typography>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                fontWeight={300}
                            >
                                @{option.login}
                            </Typography>
                        </Stack>
                    </Stack>
                )}
            />

            {isLoadingMore && (
                <Typography variant="caption" color="text.secondary">
                    Loading more users...
                </Typography>
            )}
        </Stack>
    );
};
