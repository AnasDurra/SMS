import * as actionTypes from './constants';

const initialState = {
    obligations: [],
    loading: false,
    error: null
}

const obligationsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_OBLIGATIONS:
            return { ...state, loading: true };
        case actionTypes.GET_OBLIGATIONS_SUCCESS:
            return { ...state, loading: false, obligations: action.payload.obligations };
        case actionTypes.GET_OBLIGATIONS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.SEND_OBLIGATION:
            return {...state, loading: true};
        case actionTypes.SEND_OBLIGATION_SUCCESS:
            const newObligation = action.payload.obligations;
            return {...state, 
                obligations: state.obligations.concat(newObligation),
                loading: false, 
            };
        case actionTypes.SEND_OBLIGATION_FAILED:
            return {...state, loading: false, error: action.payload.message}; 

        default:
            return state;
    }
}

export default obligationsReducer;