import { removeToken } from '@utils';

import type { AppThunk } from '@store';
import { logout } from '@store/slices';

const logoutUser = (): AppThunk => (dispatch) => {
    removeToken();
    dispatch(logout());
};

export { logoutUser };
