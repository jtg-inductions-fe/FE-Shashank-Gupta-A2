import { useEffect, useRef, useState } from 'react';

import { GitHubApiError, githubFetch } from '@services';

import { MESSAGES } from '@constant';
import type { GitHubUser, GitHubUserSearchResponse } from '@types';

const SEARCH_DEBOUNCE_DELAY = 350;
const RESULTS_PER_PAGE = 10;
const MAX_SEARCH_RESULTS = 100;
const MIN_SEARCH_LENGTH = 2;

const getSearchErrorMessage = (error: unknown): string => {
    if (error instanceof GitHubApiError) {
        switch (error.status) {
            case 401:
                return 'GitHub authentication failed.';

            case 403:
                return 'GitHub API rate limit exceeded or access was denied. Please try again later.';

            case 422:
                return 'GitHub could not process this search. Try a different query.';

            default:
                return MESSAGES.unableToFetchUsers;
        }
    }

    if (error instanceof TypeError) {
        return 'Unable to connect to GitHub. Check your internet connection.';
    }

    return MESSAGES.unableToFetchUsers;
};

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
                    const response =
                        await githubFetch<GitHubUserSearchResponse>(
                            `/search/users?q=${encodeURIComponent(query)}&per_page=${RESULTS_PER_PAGE}&page=1`,
                        );

                    if (requestId !== searchRequestId.current) {
                        return;
                    }

                    setSearchResults(response.items);

                    currentPage.current = 1;
                    totalCount.current = response.total_count;
                    loadedResultCount.current = response.items.length;
                } catch (error: unknown) {
                    if (requestId === searchRequestId.current) {
                        setSearchError(getSearchErrorMessage(error));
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
    }, [searchQuery]);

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
            const response = await githubFetch<GitHubUserSearchResponse>(
                `/search/users?q=${encodeURIComponent(query)}&per_page=${RESULTS_PER_PAGE}&page=${nextPage}`,
            );

            if (requestId !== searchRequestId.current) {
                return;
            }

            setSearchResults((previousResults) => [
                ...previousResults,
                ...response.items,
            ]);

            currentPage.current = nextPage;
            loadedResultCount.current += response.items.length;
            totalCount.current = response.total_count;
        } catch (error: unknown) {
            if (requestId === searchRequestId.current) {
                setSearchError(getSearchErrorMessage(error));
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
