import * as actionTypes from './constants';

const initialState = {
    admins: [],
    tags: [],
    loading: false,
    error: null
}

const adminsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_ADMINS:
            return { ...state, loading: true };
        case actionTypes.GET_ADMINS_SUCCESS:
            return { ...state, loading: false, admins: action.payload.admins };
        case actionTypes.GET_ADMINS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_TAGS:
            return { ...state, loading: true };
        case actionTypes.GET_TAGS_SUCCESS:
            return { ...state, loading: false, tags: action.payload.tags };
        case actionTypes.GET_TAGS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_ADMIN:
            return { ...state, loading: true };
        case actionTypes.DELETE_ADMIN_SUCCESS:
            const deletedAdmin = action.payload.admin;
            return {
                ...state,
                loading: false,
                admins: state.admins.filter(a => a.id !== deletedAdmin.id)
            };
        case actionTypes.DELETE_ADMIN_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.UPDATE_ADMIN:
            return { ...state, loading: true };
        case actionTypes.UPDATE_ADMIN_SUCCESS:
            const updatedAdmin = action.payload.admin;
            return {
                ...state,
                loading: false,
                admins: state.admins.map(
                    a => a.id === updatedAdmin.id ? updatedAdmin : a
                )
            };
        case actionTypes.UPDATE_ADMIN_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        default:
            return state;
    }
}

export default adminsReducer;