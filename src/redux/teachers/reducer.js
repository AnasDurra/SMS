import * as actionTypes from './constants';

const initialState = {
    teachers: [],
    noData: false,
    loading: false,
    error: null
}

const teachersReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_TEACHERS:
            return {...state, loading: true};
        case actionTypes.GET_TEACHERS_SUCCESS:
            let nd = false;
            if(action.payload.teachers.length === 0) {
                nd = true;
            }
            return {...state, loading: false, teachers: action.payload.teachers, noData: nd};
        case actionTypes.GET_TEACHERS_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        case actionTypes.ADD_TEACHER:
            return {...state, loading: true};
        case actionTypes.ADD_TEACHER_SUCCESS:
            const newTeacher = action.payload.teacher;
            return {...state, loading: false, teachers: state.teachers.concat(newTeacher)};
        case actionTypes.ADD_TEACHER_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        case actionTypes.DELETE_TEACHER:
            return {...state, loading: true};
        case actionTypes.DELETE_TEACHER_SUCCESS:
            const deletedTeacher = action.payload.teacher;
            return {
                ...state, 
                loading: false, 
                teachers: state.teachers.filter(t => t.id !== deletedTeacher.id)};
        case actionTypes.DELETE_TEACHER_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        case actionTypes.UPDATE_TEACHER:
            return {...state, loading: true};
        case actionTypes.UPDATE_TEACHER_SUCCESS:
            const updatedTeacher = action.payload.teacher;
            return {
                ...state, 
                loading: false, 
                teachers: state.teachers.map(
                    t => t.id === updatedTeacher.id ?
                    updatedTeacher : t )
                };
        case actionTypes.UPDATE_TEACHER_FAILED:
            return {...state, loading: false, error: action.payload.error};

        
        default:
            return state;
    }
}

export default teachersReducer;