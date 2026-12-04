import type { ReactNode } from 'react';

export interface ErrorHandlerProps {
    children: ReactNode;
}

export interface ErrorHandlerState {
    hasError: boolean;
}
