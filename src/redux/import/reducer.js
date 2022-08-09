import * as actionTypes from './constants';

const initialState = {
    lastYearClasses: [],
    noData: false,
    students: [],
    loading: false,
    error: null
}

const importReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_LAST_YEAR_CLASSES:
            return { ...state, loading: true };
        case actionTypes.GET_LAST_YEAR_CLASSES_SUCCESS:
            let nd = false;
            if(action.payload.lastYearClasses.length === 0) {
                nd = true;
            }
            return { ...state, loading: false, lastYearClasses: action.payload.lastYearClasses, noData: nd };
        case actionTypes.GET_LAST_YEAR_CLASSES_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_CLASS_STUDENTS:
            return { ...state, loading: true };
        case actionTypes.GET_CLASS_STUDENTS_SUCCESS:
            return { ...state, loading: false, students: action.payload.students };
        case actionTypes.GET_CLASS_STUDENTS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;
    }
}

export default importReducer;