import HomePage from 'pages/home-page/HomePage';
import NotFoundPage from 'pages/not-found-page/NotFoundPage';
import { BrowserRouter, Route, Routes } from 'react-router';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />}></Route>

                <Route path="*" element={<NotFoundPage />}></Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
