import { removeToken } from '@utils';

import { logout } from '@store/slices/authSlice';
import type { AppThunk } from '@store/store';

const logoutUser = (): AppThunk => (dispatch) => {
    removeToken();
    dispatch(logout());
};

export { logoutUser };
