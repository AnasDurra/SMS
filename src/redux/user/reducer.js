import * as actionTypes from './constants';

const initialState = {
    isAuthUser: !!localStorage.getItem('user'),
    user: JSON.parse(localStorage.getItem('user')) || null,
    loading: false,
    error: null
}

const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.USER_LOG_IN:
            return { ...state, loading: true };
        case actionTypes.USER_LOG_IN_SUCCESS:
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            return { ...state, loading: false, user: action.payload.user };
        case actionTypes.USER_LOG_IN_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.USER_LOG_OUT:
            return { ...state, loading: true };
        case actionTypes.USER_LOG_OUT_SUCCESS:
            localStorage.removeItem('user');
            return { ...state, loading: false, user: null };
        case actionTypes.USER_LOG_OUT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.USER_UPDATE:
            return { ...state, loading: true };
        case actionTypes.USER_UPDATE_SUCCESS:
            localStorage.removeItem('user');
            return { ...state, loading: false, user: null };
        case actionTypes.USER_UPDATE_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        default:
            return state;
    }
}

export default userReducer;