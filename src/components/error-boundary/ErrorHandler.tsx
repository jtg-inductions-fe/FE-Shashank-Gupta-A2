import { Component, type ErrorInfo } from 'react';

import { ErrorHandlerProps, ErrorHandlerState } from './ErrorHandler.types';

import { MESSAGES } from '@constant';

function reloadPage() {
    window.location.reload();
}

class ErrorHandler extends Component<ErrorHandlerProps, ErrorHandlerState> {
    state: ErrorHandlerState = {
        hasError: false,
    };

    static getDerivedStateFromError(): ErrorHandlerState {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error(MESSAGES.applicationError, error);
        console.error(MESSAGES.componentStack, errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h1>{MESSAGES.somethingWentWrong}</h1>
                    <p>{MESSAGES.cannotDisplayPage}</p>
                    <button type="button" onClick={reloadPage}>
                        {MESSAGES.reload}
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorHandler;
