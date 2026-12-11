import { useEffect, useRef, useState } from 'react';
import { QueryStatus } from '@reduxjs/toolkit/query';

import { useLazySearchUsersQuery } from '@services';

import { MESSAGES } from '@constant';
import type { ApiErrorDetails, GitHubUser } from '@types';

const SEARCH_DEBOUNCE_DELAY = 350;
const MAX_SEARCH_RESULTS = 100;
const MIN_SEARCH_LENGTH = 2;

export const useGitHubUserSearch = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<GitHubUser[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);

    const searchRequestId = useRef(0);
    const currentPage = useRef(1);
    const currentQuery = useRef('');
    const totalCount = useRef(0);
    const loadedResultCount = useRef(0);
    const isLoadingMoreRef = useRef(false);
    const [searchUsers] = useLazySearchUsersQuery();

    useEffect(() => {
        const query = searchQuery.trim();
        const requestId = ++searchRequestId.current;

        currentQuery.current = query;
        currentPage.current = 1;
        totalCount.current = 0;
        loadedResultCount.current = 0;
        isLoadingMoreRef.current = false;

        setSearchResults([]);
        setSearchError(null);
        setIsLoadingMore(false);

        if (query.length < MIN_SEARCH_LENGTH) {
            setIsSearching(false);
            return;
        }

        setIsSearching(true);

        const timeoutId = window.setTimeout(() => {
            const fetchUsers = async () => {
                try {
                    const result = await searchUsers({ query, page: 1 });

                    if (requestId === searchRequestId.current) {
                        if (result.status === QueryStatus.rejected) {
                            const apiError: ApiErrorDetails = result.error;
                            setSearchError(
                                apiError.message ?? MESSAGES.unableToFetchUsers,
                            );
                        } else if (result.status === QueryStatus.fulfilled) {
                            setSearchResults(result.data.items);

                            currentPage.current = 1;
                            totalCount.current = result.data.total_count;
                            loadedResultCount.current =
                                result.data.items.length;
                        } else {
                            setSearchError(MESSAGES.unableToFetchUsers);
                        }
                    }
                } catch {
                    if (requestId === searchRequestId.current) {
                        setSearchError(MESSAGES.unableToFetchUsers);
                    }
                } finally {
                    if (requestId === searchRequestId.current) {
                        setIsSearching(false);
                    }
                }
            };

            void fetchUsers();
        }, SEARCH_DEBOUNCE_DELAY);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [searchQuery, searchUsers]);

    const loadMoreUsers = async (): Promise<void> => {
        const requestId = searchRequestId.current;
        const availableResultCount = Math.min(
            totalCount.current,
            MAX_SEARCH_RESULTS,
        );

        if (
            isSearching ||
            isLoadingMoreRef.current ||
            loadedResultCount.current >= availableResultCount ||
            loadedResultCount.current >= MAX_SEARCH_RESULTS
        ) {
            return;
        }

        const query = currentQuery.current;
        const nextPage = currentPage.current + 1;

        isLoadingMoreRef.current = true;
        setIsLoadingMore(true);
        setSearchError(null);

        try {
            const result = await searchUsers({ query, page: nextPage });

            if (requestId === searchRequestId.current) {
                if (result.status === QueryStatus.rejected) {
                    const apiError: ApiErrorDetails = result.error;
                    setSearchError(
                        apiError.message ?? MESSAGES.unableToFetchUsers,
                    );
                } else if (result.status === QueryStatus.fulfilled) {
                    setSearchResults((previousResults) => [
                        ...previousResults,
                        ...result.data.items,
                    ]);

                    currentPage.current = nextPage;
                    loadedResultCount.current += result.data.items.length;
                    totalCount.current = result.data.total_count;
                } else {
                    setSearchError(MESSAGES.unableToFetchUsers);
                }
            }
        } catch {
            if (requestId === searchRequestId.current) {
                setSearchError(MESSAGES.unableToFetchUsers);
            }
        } finally {
            if (requestId === searchRequestId.current) {
                isLoadingMoreRef.current = false;
                setIsLoadingMore(false);
            }
        }
    };

    const hasMore =
        loadedResultCount.current <
        Math.min(totalCount.current, MAX_SEARCH_RESULTS);

    return {
        searchQuery,
        setSearchQuery,
        searchResults,
        isSearching,
        isLoadingMore,
        searchError,
        loadMoreUsers,
        hasMore,
    };
};
