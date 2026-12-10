import { getApiErrorMessage, useInitializeAuthQuery } from '@services';
import { getStoredToken } from '@utils';

import { MESSAGES } from '@constant';

const useAuth = () => {
    const { data, error, isLoading } = useInitializeAuthQuery();

    return {
        user: data ?? null,
        token: getStoredToken(),
        isAuthenticated: Boolean(data),
        isInitializing: isLoading,
        error: error
            ? getApiErrorMessage(error, MESSAGES.unableToRestoreSession)
            : null,
    };
};

export { useAuth };
