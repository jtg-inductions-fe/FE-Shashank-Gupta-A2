import { useAppSelector } from './redux';

export const useAuth = () => {
    const user = useAppSelector((state) => state.auth.user);
    const token = useAppSelector((state) => state.auth.token);
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated,
    );
    const isInitializing = useAppSelector((state) => state.auth.isInitializing);
    const isLoading = useAppSelector((state) => state.auth.isLoading);
    const error = useAppSelector((state) => state.auth.error);

    return { user, token, isAuthenticated, isInitializing, isLoading, error };
};
