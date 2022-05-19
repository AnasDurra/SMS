import * as actionTypes from './constants';

const initialState = {
    schedule: [],
    loading: false,
    error: null
}

const scheduleReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.CREATE_SCHEDULE:
            return { ...state, loading: true };
        case actionTypes.CREATE_SCHEDULE_SUCCESS:
            return { ...state, loading: false, schedule: action.payload.schedule };
        case actionTypes.CREATE_SCHEDULE_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_SCHEDULE:
            return { ...state, loading: true };
        case actionTypes.GET_SCHEDULE_SUCCESS:
            return { ...state, loading: false, schedule: action.payload.schedule };
        case actionTypes.GET_SCHEDULE_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.EDIT_SCHEDULE:
            return { ...state, loading: true };
        case actionTypes.EDIT_SCHEDULE_SUCCESS:
            return { ...state, loading: false, schedule: action.payload.schedule };
        case actionTypes.EDIT_SCHEDULE_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_SCHEDULE:
            return { ...state, loading: true };
        case actionTypes.DELETE_SCHEDULE_SUCCESS:
            return { ...state, loading: false, schedule: action.payload.schedule };
        case actionTypes.DELETE_SCHEDULE_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;
    }
}

export default scheduleReducer;