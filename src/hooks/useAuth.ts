import { getApiErrorMessage, useInitializeAuthQuery } from '@services';
import { getItem } from '@utils';

import { MESSAGES, TOKEN_KEY } from '@constant';

const useAuth = () => {
    const { data, error, isLoading } = useInitializeAuthQuery();

    return {
        user: data ?? null,
        token: getItem(TOKEN_KEY),
        isAuthenticated: Boolean(data),
        isInitializing: isLoading,
        error: error
            ? getApiErrorMessage(error, MESSAGES.unableToRestoreSession)
            : null,
    };
};

export { useAuth };
