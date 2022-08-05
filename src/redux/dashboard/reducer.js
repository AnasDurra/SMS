import * as actionTypes from './constants';

const initialState = {
    statistics: null,
    loading: false,
    error: null
}

const dashboardReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_STATISTICS:
            return {...state, loading: true};
        case actionTypes.GET_STATISTICS_SUCCESS:
            return {...state, loading: false, statistics: action.payload.statistics};
        case actionTypes.GET_STATISTICS_FAILED:
            return {...state, loading: false, error: action.message};

        default:
            return state;
    }
}

export default dashboardReducer;