import * as actionTypes from '../constants';

const initialState = {
    teacherClassrooms: [],
    loading: false,
    error: null
}

const teacherClassroomsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_TEACHER_CLASSROOMS:
            return {...state, loading: true};
        case actionTypes.GET_TEACHER_CLASSROOMS_SUCCESS:
            console.log(action.payload)
            return {...state, loading: false, teacherClassrooms: action.payload.teacherClassrooms};
        case actionTypes.GET_TEACHER_CLASSROOMS_FAILED:
            return {...state, loading: false, error: action.payload.error};
                
        default:
            return state;
        }
}

export default teacherClassroomsReducer;