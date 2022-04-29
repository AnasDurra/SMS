import * as actionTypes from './constants';

const initialState = {
    subjects: [],
    loading: false,
    error: null
}

const subjectsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_SUBJECTS:
            return {...state, loading: true};
        case actionTypes.GET_SUBJECTS_SUCCESS:
            return {...state, loading: false, subjects: action.payload.subjects.data};
        case actionTypes.GET_SUBJECTS_FAILED:
            return {...state, loading: false, error: action.message};
        default:
            return state;
    }
};

export default subjectsReducer;