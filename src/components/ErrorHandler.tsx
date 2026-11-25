import { Component, type ErrorInfo, type ReactNode } from 'react';

import {
    APPLICATION_ERROR,
    CANNOT_DISPLAY_PAGE,
    COMPONENT_STACK,
    RELOAD,
    SOMETHING_WENT_WRONG,
} from 'constant/messages';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorHandler extends Component<Props, State> {
    state: State = {
        hasError: false,
    };

    static getDerivedStateFromError(): State {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error(APPLICATION_ERROR, error);
        console.error(COMPONENT_STACK, errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h1>{SOMETHING_WENT_WRONG}</h1>
                    <p>{CANNOT_DISPLAY_PAGE}</p>
                    <button onClick={() => window.location.reload()}>
                        {RELOAD}
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorHandler;
