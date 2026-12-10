import { Outlet } from 'react-router';

import { HeaderContainer } from '../../containers/HeaderContainer';

export const Layout = () => (
    <>
        <HeaderContainer />

        <Outlet />
    </>
);
