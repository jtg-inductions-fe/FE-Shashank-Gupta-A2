import { BrowserRouter, Route, Routes } from 'react-router';

import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';

export const App = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomePage />}></Route>

            <Route path="*" element={<NotFoundPage />}></Route>
        </Routes>
    </BrowserRouter>
);
