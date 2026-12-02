import { Component, type ErrorInfo } from 'react';

import { ErrorFallback } from './ErrorFallback';
import { ErrorHandlerProps, ErrorHandlerState } from './ErrorHandler.types';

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
        console.error('Application error:', error);
        console.error('Component stack:', errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return <ErrorFallback />;
        }

        return this.props.children;
    }
}

export { ErrorHandler };
