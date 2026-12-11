type ApiErrorListener = (message: string) => void;

const listeners = new Set<ApiErrorListener>();

export const notifyApiError = (message: string) => {
    listeners.forEach((listener) => listener(message));
};

export const subscribeToApiErrors = (listener: ApiErrorListener) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};
