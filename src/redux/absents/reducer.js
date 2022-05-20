import * as actionTypes from './constants';

const initialState = {
    absents: [],
    loading: false,
    error: null
}

const absentsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.ADD_ABSENTS:
            return { ...state, loading: true };
        case actionTypes.ADD_ABSENTS_SUCCESS:
            return { ...state, loading: false, absents: action.payload.absents };
        case actionTypes.ADD_ABSENTS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_ABSENT:
            return { ...state, loading: true };
        case actionTypes.DELETE_ABSENT_SUCCESS:
            return { ...state, loading: false, absents: action.payload.absents };
        case actionTypes.DELETE_ABSENT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.JUSTIFY_ABSENT:
            return { ...state, loading: true };
        case actionTypes.JUSTIFY_ABSENT_SUCCESS:
            return { ...state, loading: false, absents: action.payload.absents };
        case actionTypes.JUSTIFY_ABSENT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default absentsReducer;