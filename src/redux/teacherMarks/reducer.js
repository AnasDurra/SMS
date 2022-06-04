import * as actionTypes from './constants';

const initialState = {
    types: [],
    marks: [],
    subjectMarks: [],
    loading: false,
    error: null
}

const teacherMarksReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_TYPES:
            return { ...state, loading: true };
        case actionTypes.GET_TYPES_SUCCESS:
            return { ...state, loading: false, types: action.payload.types };
        case actionTypes.GET_TYPES_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_SUBJECT_MARKS:
            return { ...state, loading: true };
        case actionTypes.GET_SUBJECT_MARKS_SUCCESS:
            return { ...state, loading: false, subjectMarks: action.payload.marks };
        case actionTypes.GET_SUBJECT_MARKS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default teacherMarksReducer;