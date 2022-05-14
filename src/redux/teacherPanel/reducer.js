import * as actionTypes from './constants';

const initialState = {
    teacherSubjects: [],
    loading: false,
    error: null
}

const teacherPanelReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_TEACHER_SUBJECTS:
            return {...state, loading: true};
        case actionTypes.GET_TEACHER_SUBJECTS_SUCCESS:
            return {...state, loading: false, teacherSubjects: action.payload.teacherSubjects.data};
        case actionTypes.GET_TEACHER_SUBJECTS_FAILED:
            return {...state, loading: false, error: action.payload.error};
                
        default:
            return state;
        }
}

export default teacherPanelReducer;