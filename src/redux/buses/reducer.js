import * as actionTypes from './constants';

const initialState = {
    buses: [],
    addresses: [],
    loading: false,
    error: null
}

const busesReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_BUSES:
            return { ...state, loading: true };
        case actionTypes.GET_BUSES_SUCCESS:
            return { ...state, loading: false, buses: action.payload.buses };
        case actionTypes.GET_BUSES_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_ADDRESSES:
            return { ...state, loading: true };
        case actionTypes.GET_ADDRESSES_SUCCESS:
            return { ...state, loading: false, addresses: action.payload.addresses };
        case actionTypes.GET_ADDRESSES_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        default:
            return state;

    }
}

export default busesReducer;