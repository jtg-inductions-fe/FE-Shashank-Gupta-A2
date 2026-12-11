import { useInitializeAuthQuery } from '@services';
import { getItem } from '@utils';

import { MESSAGES, TOKEN_KEY } from '@constant';
import type { ApiErrorDetails } from '@types';

const useAuth = () => {
    const { data, error, isLoading } = useInitializeAuthQuery();
    const apiError: ApiErrorDetails | undefined = error;

    return {
        user: data ?? null,
        token: getItem(TOKEN_KEY),
        isAuthenticated: Boolean(data),
        isInitializing: isLoading,
        error: apiError
            ? (apiError.message ?? MESSAGES.unableToRestoreSession)
            : null,
    };
};

export { useAuth };
