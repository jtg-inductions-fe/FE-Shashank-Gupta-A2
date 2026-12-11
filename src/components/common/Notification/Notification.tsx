import {
    type SyntheticEvent,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

import { Alert, Snackbar, type SnackbarCloseReason } from '@mui/material';

import { subscribeToApiErrors } from '@utils';

import type {
    ActiveNotification,
    NotificationProps,
    NotificationProviderProps,
} from './Notification.types';
import { NotificationContext } from './NotificationContext';

export const NotificationProvider = ({
    children,
}: NotificationProviderProps) => {
    const [notification, setNotification] = useState<ActiveNotification | null>(
        null,
    );
    const notificationId = useRef(0);

    const showNotification = useCallback(
        (message: string, severity: NotificationProps['severity']) => {
            notificationId.current += 1;
            setNotification({ id: notificationId.current, message, severity });
        },
        [],
    );

    const handleClose = (
        _event?: SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification(null);
    };

    const contextValue = useMemo(
        () => ({ showNotification }),
        [showNotification],
    );

    useEffect(
        () =>
            subscribeToApiErrors((message) =>
                showNotification(message, 'error'),
            ),
        [showNotification],
    );

    return (
        <NotificationContext.Provider value={contextValue}>
            {children}
            <Snackbar
                key={notification?.id}
                open={notification !== null}
                autoHideDuration={6000}
                onClose={handleClose}
            >
                {notification ? (
                    <Alert
                        onClose={handleClose}
                        severity={notification.severity}
                        variant="filled"
                    >
                        {notification.message}
                    </Alert>
                ) : undefined}
            </Snackbar>
        </NotificationContext.Provider>
    );
};
