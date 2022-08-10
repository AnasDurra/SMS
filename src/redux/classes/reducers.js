import * as actionTypes from './constants';

const initialState = {
    classes: [],
    noData: false,
    loading: false,
    error: null
}

const classesReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_CLASSES:
            return {...state, loading: true};
        case actionTypes.GET_CLASSES_SUCCESS:
            let nd = false;
            if(action.payload.classes.length === 0) {
                nd = true;
            }
            return {...state, loading: false, classes: action.payload.classes, noData: nd};
        case actionTypes.GET_CLASSES_FAILED:
            return {...state, loading: false, error: action.message};


        case actionTypes.DELETE_CLASS:
            return {...state, loading: true};
        case actionTypes.DELETE_CLASS_SUCCESS:
            const newClasses = state.classes.filter(c => c.id != action.payload.id);
            return {...state, loading: false, classes: newClasses};
        case actionTypes.DELETE_CLASS_FAILED:
            return {...state, loading: false, error: action.payload.error};   

        case actionTypes.ADD_CLASS:
            return {...state, loading: true};
        case actionTypes.ADD_CLASS_SUCCESS:
            const newClass = action.payload.class;
            return {...state, 
                classes: state.classes.concat(newClass),
                loading: false, 
            };
        case actionTypes.ADD_CLASS_FAILED:
            return {...state, loading: false, error: action.payload.message}; 
        
        
        case actionTypes.UPDATE_CLASS_NAME:
            return {...state, loading: true};
        case actionTypes.UPDATE_CLASS_NAME_SUCCESS:
            const updatedClass = action.payload.class;
            return {
                    ...state,
                    classes: state.classes.map(
                        c => (
                            c.id == updatedClass.id ? 
                                    {...c, name: updatedClass.name, updated_at: updatedClass.updated_at} 
                                    : c )
                            ),
                    loading: false,
                };
        case actionTypes.UPDATE_CLASS_NAME_FAILED:
            return {...state, loading: false, error: action.payload.message};

        
        case actionTypes.ADD_SUBJECTS_TO_CLASS:
            return {...state, loading: true};
        case actionTypes.ADD_SUBJECTS_TO_CLASS_SUCCESS:
            const classNewSubjects = action.payload.class;
            return {
                ...state,
                classes: state.classes.map(
                    c => (
                        c.id == classNewSubjects.id ?
                        classNewSubjects
                        : c )      
                ),
                 loading: false}
        case actionTypes.ADD_SUBJECTS_TO_CLASS_FAILED:
            return {...state, loading: false, error: action.payload.error};

        
        case actionTypes.DELETE_CLASS_SUBJECT:
            return {...state, loading: true};
        case actionTypes.DELETE_CLASS_SUBJECT_SUCCESS:
            const classAfterDeleteSubjects = action.payload.class;
            return {
                ...state,
                classes: state.classes.map(
                    c => (
                        c.id == classAfterDeleteSubjects.id ?
                        classAfterDeleteSubjects
                        : c )      
                ),
                 loading: false}
        case actionTypes.DELETE_CLASS_SUBJECT_FAILED:
            return {...state, loading: false, error: action.payload.error};

        default:
            return state;
    }
}


export default classesReducer;