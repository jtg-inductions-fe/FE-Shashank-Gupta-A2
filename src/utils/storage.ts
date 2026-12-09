const TOKEN_KEY = 'github_token';

export const getStoredToken = (): string | null =>
    localStorage.getItem(TOKEN_KEY);

export const saveToken = (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY);
};
