import * as actionTypes from './constants';

const initialState = {
    assignments: [],
    loading: false,
    error: null
}

const assignmentsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_ASSIGNMENTS:
            return {...state, loading: true};
        case actionTypes.GET_ASSIGNMENTS_SUCCESS:
            return {...state, loading: false, assignments: action.payload.assignments};
        case actionTypes.GET_ASSIGNMENTS_FAILED:
            return {...state, loading: false, error: action.message};  

        case actionTypes.ADD_ASSIGNMENT:
            return {...state, loading: true};
        case actionTypes.ADD_ASSIGNMENT_SUCCESS:
            const newAsignments = action.payload.assignment;
            return {...state, 
                assignments: state.assignments.concat(newAsignments),
                loading: false, 
            };
        case actionTypes.ADD_ASSIGNMENT_FAILED:
            return {...state, loading: false, error: action.payload.message}; 

        case actionTypes.DELETE_ASSIGNMENT:
            return {...state, loading: true};
        case actionTypes.DELETE_ASSIGNMENT_SUCCESS:
            const deletedAssignment = action.payload.assignment;
            console.log(deletedAssignment)  
            return {...state, 
                assignments: state.assignments.filter(a => a.id !== deletedAssignment.id),
                loading: false, 
            };
        case actionTypes.DELETE_ASSIGNMENT_FAILED:
                return {...state, loading: false, error: action.payload.error}; 

        case actionTypes.UPDATE_ASSIGNMENT:
            return { ...state, loading: true };
        case actionTypes.UPDATE_ASSIGNMENT_SUCCESS:
            const updatedAssignment = action.payload.assignment;
            return {
                ...state,
                loading: false,
                assignments: state.assignments.map(a => 
                    a.id === updatedAssignment.id ? updatedAssignment : a 
                )
            };
        case actionTypes.UPDATE_ASSIGNMENT_FAILED :
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_STUDENT_ASSIGNMENTS:
            return {...state, loading: true};
        case actionTypes.GET_STUDENT_ASSIGNMENTS_SUCCESS:
            return {...state, loading: false, assignments: action.payload.assignments};
        case actionTypes.GET_STUDENT_ASSIGNMENTS_FAILED:
            return {...state, loading: false, error: action.message};            

        default:
            return state;
    }
}


export default assignmentsReducer;