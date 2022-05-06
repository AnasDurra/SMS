import * as actionTypes from './constants';

const initialState = {
    classrooms: [],
    loading: false,
    error: null
}

const classroomsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_CLASSROOMS:
            return { ...state, loading: true };
        case actionTypes.GET_CLASSROOMS_SUCCESS:
            return { ...state, loading: false, classrooms: action.payload.classrooms };
        case actionTypes.GET_CLASSROOMS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_CLASSROOM:
            return { ...state, loading: true };
        case actionTypes.DELETE_CLASSROOM_SUCCESS:
            const deletedClassroom = action.payload.classroom;
            return {
                ...state,
                loading: false,
                classrooms: state.classrooms.filter(c => c.id !== deletedClassroom.id)
            };
        case actionTypes.DELETE_CLASSROOM_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.ADD_CLASSROOM:
            return { ...state, loading: true };
        case actionTypes.ADD_CLASSROOM_SUCCESS:
            const addedClassroom = action.payload.classroom;
            console.log(addedClassroom);
            return {
                ...state,
                loading: false,
                classrooms: state.classrooms.concat(addedClassroom)
            };
        case actionTypes.ADD_CLASSROOM_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.UPDATE_CLASSROOM:
            return { ...state, loading: true };
        case actionTypes.UPDATE_CLASSROOM_SUCCESS:
            const updatedClassroom = action.payload.classroom;
            console.log(updatedClassroom);
            return {
                ...state,
                loading: false,
                classrooms: state.classrooms.map(c => 
                    c.id === updatedClassroom.id ? updatedClassroom : c 
                )
            };
        case actionTypes.UPDATE_CLASSROOM_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default classroomsReducer;