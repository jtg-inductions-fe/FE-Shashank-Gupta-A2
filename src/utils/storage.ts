const TOKEN_KEY = import.meta.env.VITE_GITHUB_TOKEN_KEY;

export const getStoredToken = (): string | null =>
    localStorage.getItem(TOKEN_KEY);

export const saveToken = (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY);
};
