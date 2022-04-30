import * as actionTypes from './constants';

const initialState = {
    students: [],
    loading: false,
    error: null
}

const studentsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_STUDENTS:
            return {...state, loading: true};
        case actionTypes.GET_STUDENTS_SUCCESS:
            return {...state, loading: false, students: action.payload.students};
        case actionTypes.GET_STUDENTS_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        default:
            return state;
    }
}

export default studentsReducer;