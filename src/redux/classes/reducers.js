import * as actionTypes from './constants';

const initialState = {
    classes: [],
    loading: false,
    error: null
}

const classesReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_CLASSES:
            return {...state, loading: true};
        case actionTypes.GET_CLASSES_SUCCESS:
            return {...state, loading: false, classes: action.payload.classes};
        case actionTypes.GET_CLASSES_FAILED:
            return {...state, loading: false, error: action.message};
        default:
            return state;
    }
}

export default classesReducer;