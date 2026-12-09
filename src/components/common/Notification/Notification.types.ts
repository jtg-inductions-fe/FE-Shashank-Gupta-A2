import type { ReactNode } from 'react';

export interface NotificationProps {
    message: string;
    severity: 'error' | 'warning' | 'info' | 'success';
}

export interface ActiveNotification extends NotificationProps {
    id: number;
}

export interface NotificationContextValue {
    showNotification: (
        message: string,
        severity: NotificationProps['severity'],
    ) => void;
}

export interface NotificationProviderProps {
    children: ReactNode;
}
