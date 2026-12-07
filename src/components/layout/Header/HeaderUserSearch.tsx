import { type UIEvent, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';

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
    const [isOpen, setIsOpen] = useState(false);
    const {
        searchQuery,
        setSearchQuery,
        searchResults,
        isSearching,
        isLoadingMore,
        searchError,
        loadMoreUsers,
        hasMore,
    } = useGitHubUserSearch();

    const [searchParams, setSearchParams] = useSearchParams();

    const listboxRef = useRef<HTMLUListElement>(null);

    const canOpen = searchQuery.trim().length >= MIN_SEARCH_LENGTH;
    const isDropdownOpen = isOpen && canOpen;

    useEffect(() => {
        const listbox = listboxRef.current;

        if (
            !isDropdownOpen ||
            !listbox ||
            isSearching ||
            isLoadingMore ||
            !hasMore ||
            searchError ||
            searchResults.length === 0
        ) {
            return;
        }

        const hasScrollbar = listbox.scrollHeight > listbox.clientHeight;

        if (!hasScrollbar) {
            void loadMoreUsers();
        }
    }, [
        isDropdownOpen,
        hasMore,
        isLoadingMore,
        isSearching,
        loadMoreUsers,
        searchError,
        searchResults,
    ]);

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
    const handleUserSelect = (selectedUser: GitHubUser | string | null) => {
        if (!selectedUser) {
            return;
        }

        handleSearchInputChange('');
    };

    return (
        <Stack width={{ xs: 180, sm: 260, md: 360 }}>
            <Autocomplete<GitHubUser, false, false, true>
                freeSolo
                options={searchResults}
                inputValue={searchQuery}
                loading={isSearching || isLoadingMore}
                open={isOpen && isDropdownOpen}
                onOpen={() => setIsOpen(true)}
                onClose={(_, reason) => {
                    if (reason === 'escape') {
                        handleSearchInputChange('');
                    } else {
                        setIsOpen(false);
                    }
                }}
                filterOptions={(options) => options}
                getOptionLabel={(option) =>
                    typeof option === 'string' ? option : option.login
                }
                onChange={(_, selectedUser) => handleUserSelect(selectedUser)}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onInputChange={(_, value, reason) => {
                    if (reason === 'input' || reason === 'clear') {
                        handleSearchInputChange(value);
                    }
                }}
                noOptionsText={
                    searchQuery.trim().length < MIN_SEARCH_LENGTH
                        ? `Enter at least ${MIN_SEARCH_LENGTH} characters`
                        : (searchError ?? 'No GitHub users found')
                }
                loadingText="Searching GitHub users..."
                slotProps={{
                    listbox: {
                        ref: listboxRef,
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
