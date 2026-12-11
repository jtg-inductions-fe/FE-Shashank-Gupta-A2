import tsconfigPaths from 'vite-tsconfig-paths';

import react from '@vitejs/plugin-react';

export default {
    plugins: [react(), tsconfigPaths()],
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
        clearMocks: true,
        restoreMocks: true,
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html'],
            reportsDirectory: './coverage',
            thresholds: {
                branches: 80,
                functions: 80,
                lines: 80,
                statements: 80,
            },
            include: [
                'src/app/Root.tsx',
                'src/components/common/GuestRoute/GuestRoute.tsx',
                'src/constant/githubPat.ts',
                'src/containers/LoginContainer/LoginContainer.tsx',
                'src/hooks/useAuth.ts',
                'src/pages/LoginPage/LoginPage.tsx',
                'src/services/githubApi.ts',
                'src/utils/storage.ts',
            ],
        },
    },
};
