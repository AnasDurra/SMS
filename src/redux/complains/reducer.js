import * as actionTypes from './constants';

const initialState = {
    complains: [],
    loading: false,
    error: null
}

const complainsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_COMPLAINS:
            return { ...state, loading: true };
        case actionTypes.GET_COMPLAINS_SUCCESS:
            return { ...state, loading: false, complains: action.payload.complains };
        case actionTypes.GET_COMPLAINS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.COMPLAIN_SEEN:
            return { ...state, loading: true };
        case actionTypes.COMPLAIN_SEEN_SUCCESS:
            return { 
                ...state, 
                loading: false,
                complains: state.complains.map(c => {
                    if(c.id == action.payload.complain.id) {
                        c.seen = 1;
                        return c;
                    }
                    return c;
                }) 
            };
        case actionTypes.COMPLAIN_SEEN_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        default:
            return state;
    }
}

export default complainsReducer;