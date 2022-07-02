import * as actionTypes from './constants';

const initialState = {
    years: [],
    activeYear: null,
    check: null,
    loading: false,
    error: null
}

const archiveReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_YEARS:
            return { ...state, loading: true };
        case actionTypes.GET_YEARS_SUCCESS:
            return { ...state, loading: false, years: action.payload.years };
        case actionTypes.GET_YEARS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_ACTIVE_YEAR:
            return { ...state, loading: true };
        case actionTypes.GET_ACTIVE_YEAR_SUCCESS:
            return { ...state, loading: false, activeYear: action.payload.activeYear };
        case actionTypes.GET_ACTIVE_YEAR_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.CHECK_ACTIVE_YEAR:
            return { ...state, loading: true };
        case actionTypes.CHECK_ACTIVE_YEAR_SUCCESS:
            console.log(action.payload.activeYear);
            return { ...state, loading: false, check: action.payload.check };
        case actionTypes.CHECK_ACTIVE_YEAR_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;
    }
}

export default archiveReducer;