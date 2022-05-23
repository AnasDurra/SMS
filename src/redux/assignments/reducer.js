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
            console.log(action.payload)
            return {...state, loading: false, assignments: action.payload.assignments.data};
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

        default:
            return state;
    }
}


export default assignmentsReducer;