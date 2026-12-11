import { afterAll, afterEach, beforeAll } from 'vitest';

import { server } from './server';

import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';

beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
    server.resetHandlers();
    cleanup();
    localStorage.clear();
});

afterAll(() => {
    server.close();
});
