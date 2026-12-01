import { HomePage } from 'pages/HomePage/HomePage';
import { NotFoundPage } from 'pages/NotFoundPage/NotFoundPage';
import { BrowserRouter, Route, Routes } from 'react-router';

export function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />}></Route>

                <Route path="*" element={<NotFoundPage />}></Route>
            </Routes>
        </BrowserRouter>
    );
}
