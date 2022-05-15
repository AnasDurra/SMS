import * as actionTypes from '../constants';

const initialState = {
    teacherSubjects: [],
    loading: false,
    error: null
}

const teacherSubjectsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_TEACHER_SUBJECTS:
            return {...state, loading: true};
        case actionTypes.GET_TEACHER_SUBJECTS_SUCCESS:
            console.log(action.payload)
            return {...state, loading: false, teacherSubjects: action.payload.teacherSubjects};
        case actionTypes.GET_TEACHER_SUBJECTS_FAILED:
            return {...state, loading: false, error: action.payload.error};
                
        default:
            return state;
        }
}

export default teacherSubjectsReducer;

//console.log(action.payload)