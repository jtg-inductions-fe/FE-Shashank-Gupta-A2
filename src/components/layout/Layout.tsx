import { Outlet } from 'react-router';

import { Header } from './Header';

export const Layout = () => (
    <>
        <Header />

        <Outlet />
    </>
);
