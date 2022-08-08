import * as actionTypes from './constants';

const initialState = {
    subjects: [],
    loading: false,
    error: null
}

const subjectsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_SUBJECTS:
            return { ...state, loading: true };
        case actionTypes.GET_SUBJECTS_SUCCESS:
            return { ...state, loading: false, subjects: action.payload.subjects.data };
        case actionTypes.GET_SUBJECTS_FAILED:
            return { ...state, loading: false, error: action.message };

        case actionTypes.ADD_SUBJECT:
            return { ...state, loading: true };
        case actionTypes.ADD_SUBJECT_SUCCESS:
            const newSubject = action.payload.subject;
            return {
                ...state,
                subjects: state.subjects.concat(newSubject),
                loading: false,
            };
        case actionTypes.ADD_SUBJECT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_SUBJECT:
            return { ...state, loading: true };
        case actionTypes.DELETE_SUBJECT_SUCCESS:
            const deletedSubject = action.payload.subject;
            return {
                ...state,
                subjects: state.subjects.filter(s => s.id !== deletedSubject.id),
                loading: false,
            };
        case actionTypes.DELETE_SUBJECT_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        case actionTypes.UPDATE_SUBJECT:
            return { ...state, loading: true };
        case actionTypes.UPDATE_SUBJECT_SUCCESS:
            const updatedSubject = action.payload.subject;
            console.log(updatedSubject);
            return {
                ...state,
                subjects: state.subjects.map(s => {
                    if(s.id === updatedSubject.id)
                        return updatedSubject;
                    else
                        return s;
                }),
                loading: false,
            };
        case actionTypes.UPDATE_SUBJECT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;
    }
};

export default subjectsReducer;