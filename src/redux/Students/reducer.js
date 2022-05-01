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
        
        case actionTypes.ADD_STUDENT:
            return {...state, loading: true};
        case actionTypes.ADD_STUDENT_SUCCESS:
            //should i add the student here?
            return {...state, loading: false};
        case actionTypes.ADD_STUDENT_FAILED:
            return {...state, loading: false, error: action.payload.error};
        

        case actionTypes.DELETE_STUDENT:
            return {...state, loading: true};
        case actionTypes.DELETE_STUDENT_SUCCESS:
            const deletedStudent = action.payload.student;
            return {
                ...state, 
                loading: false, 
                students: state.students.filter(s => s.id != deletedStudent.id)
            };
        case actionTypes.DELETE_STUDENT_FAILED:
            return {...state, loading: false, error: action.payload.error};

        case actionTypes.EDIT_STUDENT:
            return {...state, loading: true};
        case actionTypes.EDIT_STUDENT_SUCCESS:
            const editedStudent = action.payload.student.data;
            console.log(editedStudent.id);
            return {
                ...state, 
                loading: false, 
                students: state.students.map(
                    s => (
                        s.id == editedStudent.id ? 
                                editedStudent 
                                : s )
                        ),
            };
        case actionTypes.EDIT_STUDENT_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        default:
            return state;
    }
}

export default studentsReducer;